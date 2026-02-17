package com.example.backend.dto;

import java.math.BigDecimal;

public class BudgetDTO {
    private Long id;
    private String category;
    private BigDecimal limit;
    private BigDecimal spent;
    private int percentage;
    private boolean warning;

    public BudgetDTO(Long id, String category, BigDecimal limit, BigDecimal spent) {
        this.id = id;
        this.category = category;
        this.limit = limit;
        this.spent = spent;
        if (limit.compareTo(BigDecimal.ZERO) > 0) {
            this.percentage = Math.min(
                    spent.divide(limit, 2, java.math.RoundingMode.HALF_UP).multiply(new BigDecimal(100)).intValue(),
                    100);
        } else {
            this.percentage = 100;
        }
        this.warning = spent.compareTo(limit) > 0;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getCategory() {
        return category;
    }

    public BigDecimal getLimit() {
        return limit;
    }

    public BigDecimal getSpent() {
        return spent;
    }

    public int getPercentage() {
        return percentage;
    }

    public boolean isWarning() {
        return warning;
    }
}
