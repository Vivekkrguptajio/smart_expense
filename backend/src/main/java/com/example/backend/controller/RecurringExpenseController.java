package com.example.backend.controller;

import com.example.backend.model.Expense;
import com.example.backend.model.RecurringExpense;
import com.example.backend.service.RecurringExpenseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recurring")
@CrossOrigin
public class RecurringExpenseController {

    private final RecurringExpenseService recurringExpenseService;

    public RecurringExpenseController(RecurringExpenseService recurringExpenseService) {
        this.recurringExpenseService = recurringExpenseService;
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<RecurringExpense>> getUserRecurringExpenses(@PathVariable Long userId) {
        return ResponseEntity.ok(recurringExpenseService.getAllByUser(userId));
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<RecurringExpense> createRecurringExpense(@PathVariable Long userId,
            @RequestBody RecurringExpense recurringExpense) {
        return ResponseEntity.ok(recurringExpenseService.createRecurringExpense(userId, recurringExpense));
    }

    @PostMapping("/{id}/pay")
    public ResponseEntity<Expense> payRecurringExpense(@PathVariable Long id) {
        return ResponseEntity.ok(recurringExpenseService.payRecurringExpense(id));
    }
}
