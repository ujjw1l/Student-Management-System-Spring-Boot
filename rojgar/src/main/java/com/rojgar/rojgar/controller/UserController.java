package com.rojgar.rojgar.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.rojgar.rojgar.model.User;
import com.rojgar.rojgar.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // GET all users
    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // 🔐 LOGIN API
    @PostMapping("/login")
    public User login(@RequestBody User user) {
        return userRepository
            .findByEmailAndPassword(user.getEmail(), user.getPassword())
            .orElseThrow(() -> new RuntimeException("Invalid credentials"));
    }

    // 📝 REGISTER API
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        // Check if email already exists
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }
        return userRepository.save(user);
    }

    // Check if email exists
    @GetMapping("/check-email")
    public boolean checkEmail(@RequestParam String email) {
        return userRepository.findByEmail(email).isPresent();
    }
}