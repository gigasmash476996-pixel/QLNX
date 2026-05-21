package com.example.backend.controllers;
import com.example.backend.models.User;
import com.example.backend.repositories.UserRepository;
import com.example.backend.repositories.WorkLogRepository;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/manager")
@CrossOrigin(origins = "*")
public class ManagerController {
    @Autowired
    private com.example.backend.repositories.UserRepository userRepository;
    @Autowired
    private com.example.backend.repositories.WorkLogRepository workLogRepository;;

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
@GetMapping("/staff-list")
    public List<User> getAllStaff() {
        return userRepository.findAll();
    }

@PutMapping("/update-staff/{id}")
    public User updateStaff(@PathVariable Long id, @RequestBody User staffDetails) {
        return userRepository.findById(id).map(user -> {
            user.setFullName(staffDetails.getFullName());
            user.setRole(staffDetails.getRole());
            user.setHourlyRate(staffDetails.getHourlyRate()); 
            user.setStatus(staffDetails.getStatus()); // Lưu ACTIVE, ON_LEAVE hoặc RESIGNED
            return userRepository.save(user);
        }).orElseThrow(() -> new RuntimeException("Không tìm thấy nhân viên hợp lệ!"));
    }

    @PutMapping("/assign-schedule/{id}")
    public User assignSchedule(@PathVariable Long id, @RequestBody Map<String, String> data) {
        return userRepository.findById(id).map(user -> {
            user.setWorkShift(data.get("shift"));
            user.setWorkDays(data.get("days"));
            return userRepository.save(user);
        }).orElseThrow(() -> new RuntimeException("Lỗi xếp lịch!"));
    }

@GetMapping("/calculate-salaries")
    public List<Map<String, Object>> getSalaryReport() {
        List<User> staffs = userRepository.findAll();
        List<Map<String, Object>> report = new ArrayList<>();  
        for (User s : staffs) {
            Map<String, Object> item = new HashMap<>();
            item.put("name", s.getFullName());
            long absentDays = workLogRepository.countByUserIdAndStatus(s.getId(), "ABSENT");
            long lateDays = workLogRepository.countByUserIdAndStatus(s.getId(), "LATE");
            item.put("absentDays", absentDays);
            item.put("lateDays", lateDays);
            Double totalHours = workLogRepository.sumHoursWorkedByUserId(s.getId());
            if (totalHours == null) totalHours = 0.0;
            item.put("totalHours", totalHours);
            double rate = s.getHourlyRate() != null ? s.getHourlyRate() : 0;
            double baseSalary = totalHours * rate;
            Double totalBonus = workLogRepository.sumBonusByUserId(s.getId());
            item.put("totalBonus", totalBonus);
            double finalSalary = baseSalary + totalBonus;
            item.put("totalPayment", finalSalary);
            
            report.add(item);
        }
        return report;
    }
    @GetMapping("/status-statistics")
    public Map<String, Integer> getStatusStats() {
        List<User> users = userRepository.findAll();
        Map<String, Integer> stats = new HashMap<>();
        stats.put("Working", 0);
        stats.put("On Leave", 0);
        stats.put("Resigned", 0);

        for (User u : users) {
            if (u.getStatus() != null) {
                String s = u.getStatus().toUpperCase();
                if ("ACTIVE".equals(s)) stats.put("Working", stats.get("Working") + 1);
                else if ("ON_LEAVE".equals(s)) stats.put("On Leave", stats.get("On Leave") + 1);
                else if ("RESIGNED".equals(s)) stats.put("Resigned", stats.get("Resigned") + 1);
            }
        }
        return stats;
    }
}



