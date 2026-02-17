package com.example.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class TransactionDTO implements Comparable<TransactionDTO> {
    private Long id;
    private String type; // "income" or "expense"
    private BigDecimal amount;
    private String category;
    private String description;
    private LocalDate date;

    // Constructors
    public TransactionDTO() {
    }

    public TransactionDTO(Long id, String type, BigDecimal amount, String category, String description,
            LocalDate date) {
        this.id = id;
        this.type = type;
        this.amount = amount;
        this.category = category;
        this.description = description;
        this.date = date;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    @Override
    public int compareTo(TransactionDTO other) {
        // Sort by date descending (newest first)
        return other.date.compareTo(this.date);
    }
}
