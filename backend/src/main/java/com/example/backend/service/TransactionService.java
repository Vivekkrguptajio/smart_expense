package com.example.backend.service;

import com.example.backend.dto.TransactionDTO;
import com.example.backend.model.Expense;
import com.example.backend.model.Income;
import com.example.backend.repository.ExpenseRepository;
import com.example.backend.repository.IncomeRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TransactionService {

    private final IncomeRepository incomeRepository;
    private final ExpenseRepository expenseRepository;

    public TransactionService(IncomeRepository incomeRepository, ExpenseRepository expenseRepository) {
        this.incomeRepository = incomeRepository;
        this.expenseRepository = expenseRepository;
    }

    public List<TransactionDTO> getAllTransactions(Long userId) {
        List<Income> incomes = incomeRepository.findByUserId(userId);
        List<Expense> expenses = expenseRepository.findByUserId(userId);

        List<TransactionDTO> transactions = new ArrayList<>();

        // Map Incomes
        transactions.addAll(incomes.stream()
                .map(income -> new TransactionDTO(
                        income.getId(),
                        "income",
                        income.getAmount(),
                        income.getSource(), // Use source as category for income
                        income.getDescription(),
                        income.getIncomeDate()))
                .collect(Collectors.toList()));

        // Map Expenses
        transactions.addAll(expenses.stream()
                .map(expense -> new TransactionDTO(
                        expense.getId(),
                        "expense",
                        expense.getAmount(),
                        expense.getCategory(),
                        expense.getDescription(),
                        expense.getExpenseDate()))
                .collect(Collectors.toList()));

        // Sort by date descending
        Collections.sort(transactions);

        return transactions;
    }
}
