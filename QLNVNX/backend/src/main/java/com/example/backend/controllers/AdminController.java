package com.example.backend.controllers;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalMonthlyBikes", 15240);
        stats.put("projectedRevenue", "30.4M");
        stats.put("activeStaff", 8);
        return stats;
    }

    @GetMapping("/parking-zones")
    public List<Map<String, Object>> getZones() {
        return List.of(
            Map.of("manager", "Nguyễn Văn A", "zone", "Khu A - Tòa Trung Tâm", "capacity", 500, "status", "OPEN"),
            Map.of("manager", "Trần Thị B", "zone", "Khu B - Thư Viện", "capacity", 300, "status", "OPEN")
        );
    }
}
