package com.rojgar.rojgar.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.rojgar.rojgar.model.Job;

public interface JobRepository extends JpaRepository<Job, Long> {
}