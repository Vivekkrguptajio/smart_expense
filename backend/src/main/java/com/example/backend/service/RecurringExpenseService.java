package com.example.backend.service;

import com.example.backend.model.Expense;
import com.example.backend.model.RecurringExpense;
import com.example.backend.model.User;
import com.example.backend.repository.ExpenseRepository;
import com.example.backend.repository.RecurringExpenseRepository;
import com.example.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class RecurringExpenseService {

    private final RecurringExpenseRepository recurringExpenseRepository;
    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public RecurringExpenseService(RecurringExpenseRepository recurringExpenseRepository,
            ExpenseRepository expenseRepository,
            UserRepository userRepository) {
        this.recurringExpenseRepository = recurringExpenseRepository;
        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
    }

    public List<RecurringExpense> getAllByUser(Long userId) {
        return recurringExpenseRepository.findByUserId(userId);
    }

    public RecurringExpense createRecurringExpense(Long userId, RecurringExpense recurringExpense) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        recurringExpense.setUser(user);
        return recurringExpenseRepository.save(recurringExpense);
    }

    public Expense payRecurringExpense(Long recurringId) {
        RecurringExpense recurring = recurringExpenseRepository.findById(recurringId)
                .orElseThrow(() -> new RuntimeException("Recurring Expense not found"));

        Expense expense = new Expense();
        expense.setUser(recurring.getUser());
        expense.setAmount(recurring.getAmount());
        expense.setCategory(recurring.getCategory());
        expense.setDescription("Automatic Deducted: " + recurring.getName());
        expense.setExpenseDate(LocalDate.now());

        return expenseRepository.save(expense);
    }
}
