package com.rojgar.rojgar.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.rojgar.rojgar.model.User;
import java.util.Optional;  // IMPORTANT

public interface UserRepository extends JpaRepository<User, Long> {

    // LOGIN METHOD
    Optional<User> findByEmailAndPassword(String email, String password);

    // REGISTER CHECK
    Optional<User> findByEmail(String email);
}   