package com.example.backend.models;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
@Entity
@Table(name = "work_logs")
@Data 
public class WorkLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne 
    @JoinColumn(name = "user_id")
    private User user;
    private LocalDate workDate;
    private String status; //ABSENT mặc định, LATE, PRESENT
    private Double hoursWorked;
    private Double bonusAmount;
}