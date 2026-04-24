package com.rojgar.rojgar.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.rojgar.rojgar.model.SavedJob;
import com.rojgar.rojgar.repository.SavedJobRepository;

@RestController
@RequestMapping("/api/saved-jobs")
@CrossOrigin(origins = "*")
public class SavedJobController {

    @Autowired
    private SavedJobRepository savedJobRepository;

    // ✅ SAVE JOB
    @PostMapping
    public SavedJob saveJob(@RequestBody SavedJob savedJob) {

        if (savedJobRepository
                .findByUserIdAndJobId(savedJob.getUserId(), savedJob.getJobId())
                .isPresent()) {
            throw new RuntimeException("Job already saved");
        }

        return savedJobRepository.save(savedJob);
    }

    // ✅ GET SAVED JOBS
    @GetMapping("/{userId}")
    public List<SavedJob> getSavedJobs(@PathVariable Long userId) {
        return savedJobRepository.findByUserId(userId);
    }

    // ✅ DELETE SAVED JOB
    @DeleteMapping("/{id}")
    public void deleteSavedJob(@PathVariable Long id) {
        savedJobRepository.deleteById(id);
    }
}