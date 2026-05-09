package com.example.backend.controllers;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/manager")
@CrossOrigin(origins = "*")
public class ManagerController {

    @GetMapping("/occupancy")
    public Map<String, Object> getOccupancy() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("current", 412);
        stats.put("max", 500);
        stats.put("lecturerCount", 45);
        stats.put("studentCount", 367);
        return stats;
    }

    @GetMapping("/logs")
    public List<Map<String, String>> getLogs() {
        return List.of(
            Map.of("plate", "59-G1 123.45", "type", "STUDENT", "action", "IN", "time", "14:20"),
            Map.of("plate", "59-A1 555.66", "type", "LECTURER", "action", "OUT", "time", "14:15")
        );
    }
}
