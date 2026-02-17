package com.example.backend.controller;

import com.example.backend.model.Expense;
import com.example.backend.service.ExpenseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @PostMapping
    public ResponseEntity<?> addExpense(@RequestBody Map<String, Object> payload) {
        try {
            Long userId = Long.valueOf(payload.get("userId").toString());
            Expense expense = new Expense();
            expense.setAmount(new java.math.BigDecimal(payload.get("amount").toString()));
            expense.setCategory((String) payload.get("category"));
            expense.setDescription((String) payload.get("description"));
            expense.setExpenseDate(java.time.LocalDate.parse((String) payload.get("expenseDate")));

            Expense newExpense = expenseService.addExpense(expense, userId);
            return ResponseEntity.ok(newExpense);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error adding expense: " + e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Expense>> getUserExpenses(@PathVariable Long userId) {
        return ResponseEntity.ok(expenseService.getExpensesByUserId(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteExpense(@PathVariable Long id) {
        expenseService.deleteExpense(id);
        return ResponseEntity.ok("Expense deleted successfully");
    }
}
