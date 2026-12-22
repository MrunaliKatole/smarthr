package com.smarthr.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.smarthr.dto.EmployeeRequest;
import com.smarthr.dto.EmployeeResponse;
import com.smarthr.entity.Employee;
import com.smarthr.entity.User;
import com.smarthr.entity.Department;
import com.smarthr.repository.EmployeeRepository;
import com.smarthr.repository.UserRepository;
import com.smarthr.repository.DepartmentRepository;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder passwordEncoder;

    public EmployeeService(EmployeeRepository employeeRepository,
            UserRepository userRepository,
            DepartmentRepository departmentRepository,
            PasswordEncoder passwordEncoder) {
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
        this.departmentRepository = departmentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    private EmployeeResponse convert(Employee e) {
        return new EmployeeResponse(
            e.getId(),
            e.getEmployeeCode(),
            e.getFirstName(),
            e.getLastName(),
            e.getPhone(),
            e.getDesignation(),
            e.getJoiningDate(),
            e.getSalary(),
            e.getUser().getEmail(),
            e.getDepartment() != null ? e.getDepartment().getName() : ""
        );
    }

    public List<EmployeeResponse> getAllEmployees() {
        return employeeRepository.findAll()
                .stream().map(this::convert).toList();
    }

    public EmployeeResponse getEmployeeById(Long id) {
        Employee e = employeeRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Employee not found"));
        return convert(e);
    }

    public EmployeeResponse createEmployee(EmployeeRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT, "Email already exists");
        }

        Department department = departmentRepository.findById(
            request.getDepartmentId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Department not found"));

        // Employee ka record-keeping account (login ke liye nahi, role EMPLOYEE)
        User user = new User();
        user.setFullName(request.getFirstName() + " " + request.getLastName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode("Welcome@123"));
        user.setRole("EMPLOYEE");
        user.setEnabled(true);
        user = userRepository.save(user);

        Employee employee = new Employee();
        employee.setUser(user);
        employee.setDepartment(department);
        employee.setEmployeeCode(request.getEmployeeCode());
        employee.setFirstName(request.getFirstName());
        employee.setLastName(request.getLastName());
        employee.setPhone(request.getPhone());
        employee.setDesignation(request.getDesignation());
        employee.setJoiningDate(request.getJoiningDate());
        employee.setSalary(request.getSalary());

        return convert(employeeRepository.save(employee));
    }

    public EmployeeResponse updateEmployee(Long id,
            EmployeeRequest request) {

        Employee employee = employeeRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Employee not found"));

        Department department = departmentRepository.findById(
            request.getDepartmentId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Department not found"));

        employee.setDepartment(department);
        employee.setEmployeeCode(request.getEmployeeCode());
        employee.setFirstName(request.getFirstName());
        employee.setLastName(request.getLastName());
        employee.setPhone(request.getPhone());
        employee.setDesignation(request.getDesignation());
        employee.setJoiningDate(request.getJoiningDate());
        employee.setSalary(request.getSalary());

        return convert(employeeRepository.save(employee));
    }

    public void deleteEmployee(Long id) {
        Employee employee = employeeRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Employee not found"));

        employeeRepository.delete(employee);
    }
}