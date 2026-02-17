package com.example.backend.service;

import com.example.backend.model.Goal;
import com.example.backend.model.User;
import com.example.backend.repository.GoalRepository;
import com.example.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import com.example.backend.model.Expense;
import com.example.backend.model.Income;
import com.example.backend.repository.ExpenseRepository;
import com.example.backend.repository.IncomeRepository;
import java.time.LocalDate;

@Service
public class GoalService {

    private final GoalRepository goalRepository;
    private final UserRepository userRepository;
    private final IncomeRepository incomeRepository;
    private final ExpenseRepository expenseRepository;

    public GoalService(GoalRepository goalRepository, UserRepository userRepository,
            IncomeRepository incomeRepository, ExpenseRepository expenseRepository) {
        this.goalRepository = goalRepository;
        this.userRepository = userRepository;
        this.incomeRepository = incomeRepository;
        this.expenseRepository = expenseRepository;
    }

    public List<Goal> getGoalsByUser(Long userId) {
        return goalRepository.findByUserId(userId);
    }

    public Goal createGoal(Long userId, Goal goal) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        goal.setUser(user);
        if (goal.getCurrentAmount() == null) {
            goal.setCurrentAmount(BigDecimal.ZERO);
        }
        return goalRepository.save(goal);
    }

    public Goal addSavings(Long goalId, BigDecimal amount) {
        Goal goal = goalRepository.findById(goalId)
                .orElseThrow(() -> new RuntimeException("Goal not found"));

        Long userId = goal.getUser().getId();

        // 1. Calculate Current Balance
        List<Income> incomes = incomeRepository.findByUserId(userId);
        List<Expense> expenses = expenseRepository.findByUserId(userId);

        BigDecimal totalIncome = incomes.stream()
                .map(Income::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalExpense = expenses.stream()
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal currentBalance = totalIncome.subtract(totalExpense);

        // 2. Check if Balance is Sufficient
        if (currentBalance.compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance. Current balance: " + currentBalance);
        }

        // 3. Create Expense Record for Savings
        Expense savingsExpense = new Expense();
        savingsExpense.setUser(goal.getUser());
        savingsExpense.setAmount(amount);
        savingsExpense.setCategory("Savings");
        savingsExpense.setDescription("Added to goal: " + goal.getName());
        savingsExpense.setExpenseDate(LocalDate.now());
        expenseRepository.save(savingsExpense);

        // 4. Update Goal Amount
        goal.setCurrentAmount(goal.getCurrentAmount().add(amount));
        return goalRepository.save(goal);
    }
}
