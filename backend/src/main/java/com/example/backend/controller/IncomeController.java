package com.example.backend.controller;

import com.example.backend.model.Income;
import com.example.backend.service.IncomeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/incomes")
@CrossOrigin
public class IncomeController {

    private final IncomeService incomeService;

    public IncomeController(IncomeService incomeService) {
        this.incomeService = incomeService;
    }

    @PostMapping
    public ResponseEntity<?> addIncome(@RequestBody Map<String, Object> payload) {
        try {
            Long userId = Long.valueOf(payload.get("userId").toString());
            Income income = new Income();
            income.setAmount(new java.math.BigDecimal(payload.get("amount").toString()));
            income.setSource((String) payload.get("source"));
            income.setDescription((String) payload.get("description"));
            income.setIncomeDate(java.time.LocalDate.parse((String) payload.get("incomeDate")));

            Income newIncome = incomeService.addIncome(income, userId);
            return ResponseEntity.ok(newIncome);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error adding income: " + e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Income>> getUserIncomes(@PathVariable Long userId) {
        return ResponseEntity.ok(incomeService.getIncomesByUserId(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteIncome(@PathVariable Long id) {
        incomeService.deleteIncome(id);
        return ResponseEntity.ok("Income deleted successfully");
    }
}
