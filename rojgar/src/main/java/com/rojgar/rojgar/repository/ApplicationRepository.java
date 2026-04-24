package com.rojgar.rojgar.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.rojgar.rojgar.model.Application;
import java.util.Optional;
import java.util.List;


public interface ApplicationRepository extends JpaRepository<Application, Long> {
    Optional<Application> findByUserIdAndJobId(Long userId, Long jobId);
    List<Application> findByJobId(Long jobId);
    List<Application> findByUserId(Long userId);
}