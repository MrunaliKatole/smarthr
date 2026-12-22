package com.smarthr.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.smarthr.dto.UserOption;
import com.smarthr.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Used by the Add Employee form dropdown
    @GetMapping("/available")
    public List<UserOption> availableUsers() {
        return userRepository.findUsersWithoutEmployee().stream()
                .map(u -> new UserOption(u.getId(), u.getFullName(), u.getEmail()))
                .toList();
    }
}