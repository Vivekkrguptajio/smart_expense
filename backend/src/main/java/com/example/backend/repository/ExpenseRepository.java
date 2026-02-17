package com.example.backend.repository;

import com.example.backend.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findByUserId(Long userId);

    @org.springframework.data.jpa.repository.Query("SELECT SUM(e.amount) FROM Expense e WHERE e.user.id = :userId AND e.category = :category AND e.expenseDate BETWEEN :startDate AND :endDate")
    java.math.BigDecimal sumAmountByUserIdAndCategoryAndDateRange(Long userId, String category,
            java.time.LocalDate startDate, java.time.LocalDate endDate);
}
