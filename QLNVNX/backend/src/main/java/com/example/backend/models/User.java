package com.example.backend.models;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users")
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String username;
    private String password;
    private String role; // ADMIN, MANAGER, STAFF
    private String status; //ACTIVE, ON_LEAVE, RESIGNED
    private String fullName;
    private Double salary;
    private Double hourlyRate;
    private String workShift; //SHIFT 1: 6 AM - 14 PM, SHIFT 2: 14 PM - 22 PM
    private String workDays; // Ngày trong tuần (Sunday, Monday,...) 
    
}
