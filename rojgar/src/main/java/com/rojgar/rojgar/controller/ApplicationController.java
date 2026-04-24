package com.rojgar.rojgar.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.rojgar.rojgar.model.Application;
import com.rojgar.rojgar.model.User;
import com.rojgar.rojgar.repository.ApplicationRepository;
import com.rojgar.rojgar.repository.UserRepository;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ APPLY FOR JOB (with duplicate check)
    @PostMapping
    public Application apply(@RequestBody Application application) {

        if (applicationRepository
                .findByUserIdAndJobId(application.getUserId(), application.getJobId())
                .isPresent()) {
            throw new RuntimeException("You have already applied to this job");
        }

        return applicationRepository.save(application);
    }

    // ✅ GET APPLICATIONS FOR A JOB (with user details)
    @GetMapping("/job/{jobId}")
    public List<Application> getApplicationsByJob(@PathVariable Long jobId) {

        List<Application> applications = applicationRepository.findByJobId(jobId);

        for (Application app : applications) {
            User user = userRepository.findById(app.getUserId()).orElse(null);
            app.setUser(user);
        }

        return applications;
    }

    // ✅ GET APPLICATIONS BY USER
    @GetMapping
    public List<Application> getApplicationsByUser(@RequestParam Long userId) {
        return applicationRepository.findByUserId(userId);
    }

    // ✅ UPDATE STATUS (SHORTLIST / REJECT)
    @PutMapping("/{id}")
    public Application updateStatus(@PathVariable Long id, @RequestBody Application updatedApp) {

        Application app = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        app.setStatus(updatedApp.getStatus());

        return applicationRepository.save(app);
    }
}