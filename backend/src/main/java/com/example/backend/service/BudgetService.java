package com.example.backend.service;

import com.example.backend.dto.BudgetDTO;
import com.example.backend.model.Budget;
import com.example.backend.model.User;
import com.example.backend.repository.BudgetRepository;
import com.example.backend.repository.ExpenseRepository;
import com.example.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public BudgetService(BudgetRepository budgetRepository,
            ExpenseRepository expenseRepository,
            UserRepository userRepository) {
        this.budgetRepository = budgetRepository;
        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
    }

    public List<BudgetDTO> getBudgetOverview(Long userId) {
        List<Budget> budgets = budgetRepository.findByUserId(userId);
        List<BudgetDTO> overview = new ArrayList<>();

        LocalDate startDate = YearMonth.now().atDay(1);
        LocalDate endDate = YearMonth.now().atEndOfMonth();

        for (Budget budget : budgets) {
            BigDecimal spent = expenseRepository.sumAmountByUserIdAndCategoryAndDateRange(
                    userId, budget.getCategory(), startDate, endDate);

            if (spent == null)
                spent = BigDecimal.ZERO;

            overview.add(new BudgetDTO(budget.getId(), budget.getCategory(), budget.getAmount(), spent));
        }
        return overview;
    }

    public Budget setBudget(Long userId, String category, BigDecimal amount) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Optional<Budget> existing = budgetRepository.findByUserIdAndCategory(userId, category);
        Budget budget;
        if (existing.isPresent()) {
            budget = existing.get();
            budget.setAmount(amount);
        } else {
            budget = new Budget(user, category, amount);
        }
        return budgetRepository.save(budget);
    }
}
