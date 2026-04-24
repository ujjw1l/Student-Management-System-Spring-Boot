package com.rojgar.rojgar.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.rojgar.rojgar.model.SavedJob;

import java.util.List;
import java.util.Optional;

public interface SavedJobRepository extends JpaRepository<SavedJob, Long> {

    List<SavedJob> findByUserId(Long userId);

    Optional<SavedJob> findByUserIdAndJobId(Long userId, Long jobId);
}