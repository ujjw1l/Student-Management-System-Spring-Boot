package com.rojgar.rojgar.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "jobs")
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String location;
    private Double salary;

    private Long companyId;
    private Long postedBy;

    private LocalDateTime createdAt = LocalDateTime.now();

    // Getters & Setters

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getLocation() { return location; }
    public Double getSalary() { return salary; }
    public Long getCompanyId() { return companyId; }
    public Long getPostedBy() { return postedBy; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setLocation(String location) { this.location = location; }
    public void setSalary(Double salary) { this.salary = salary; }
    public void setCompanyId(Long companyId) { this.companyId = companyId; }
    public void setPostedBy(Long postedBy) { this.postedBy = postedBy; }
}