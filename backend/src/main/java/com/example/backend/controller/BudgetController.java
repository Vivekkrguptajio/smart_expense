package com.example.backend.controller;

import com.example.backend.dto.BudgetDTO;
import com.example.backend.model.Budget;
import com.example.backend.service.BudgetService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/budgets")
@CrossOrigin
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    @GetMapping("/overview/{userId}")
    public ResponseEntity<List<BudgetDTO>> getBudgetOverview(@PathVariable Long userId) {
        return ResponseEntity.ok(budgetService.getBudgetOverview(userId));
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<Budget> setBudget(@PathVariable Long userId, @RequestBody Map<String, Object> payload) {
        String category = (String) payload.get("category");
        BigDecimal amount = new BigDecimal(payload.get("amount").toString());
        return ResponseEntity.ok(budgetService.setBudget(userId, category, amount));
    }
}
