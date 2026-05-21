package com.example.backend.controllers;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin(origins = "*")
public class StaffController {

    @PostMapping("/check-in")
    public Map<String, String> checkIn(@RequestBody Map<String, String> data) {
        return Map.of("status", "success", "message", "Xe " + data.get("plate") + " đã vào bãi");
    }

    @PostMapping("/check-out")
    public Map<String, String> checkOut(@RequestBody Map<String, String> data) {
        return Map.of("status", "success", "message", "Xe " + data.get("plate") + " đã ra bãi");
    }

    @GetMapping("/last-scan")
    public Map<String, String> getLastScan() {
        return Map.of(
            "plate", "59-P2 888.88",
            "ownerType", "LECTURER"
        );
    }
}
