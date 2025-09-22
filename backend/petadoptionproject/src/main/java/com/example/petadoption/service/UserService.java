package com.example.petadoption.service;

import com.example.petadoption.model.User;
import com.example.petadoption.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Register user without password encoding
    public User registerUser(User user) {
        // just save the raw password (⚠️ not secure, but works without Spring Security)
        return userRepository.save(user);
    }

    // Simple login check (username + password match directly)
    public boolean login(String username, String password) {
        return userRepository.findByUsername(username)
                .map(user -> password.equals(user.getPassword()))
                .orElse(false);
    }
}
