package com.example.backend.controller;

import com.example.backend.dto.DashboardDTO;
import com.example.backend.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/summary/{userId}")
    public ResponseEntity<DashboardDTO> getDashboardSummary(@PathVariable Long userId) {
        return ResponseEntity.ok(dashboardService.getDashboardSummary(userId));
    }
}
