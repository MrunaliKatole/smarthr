package com.smarthr.dto;

// Small object for the "Select user" dropdown. No password is ever sent.
public class UserOption {

    private Long id;
    private String fullName;
    private String email;

    public UserOption(Long id, String fullName, String email) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
    }

    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
}