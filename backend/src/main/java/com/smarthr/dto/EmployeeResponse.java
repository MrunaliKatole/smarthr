
package com.smarthr.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class EmployeeResponse {

    private Long id;
    private String employeeCode;
    private String firstName;
    private String lastName;
    private String phone;
    private String designation;
    private LocalDate joiningDate;
    private BigDecimal salary;
    private String email;
    private String departmentName;

    public EmployeeResponse(Long id, String employeeCode,
            String firstName, String lastName, String phone,
            String designation, LocalDate joiningDate,
            BigDecimal salary, String email, String departmentName) {

        this.id = id;
        this.employeeCode = employeeCode;
        this.firstName = firstName;
        this.lastName = lastName;
        this.phone = phone;
        this.designation = designation;
        this.joiningDate = joiningDate;
        this.salary = salary;
        this.email = email;
        this.departmentName = departmentName;
    }

    public Long getId() { return id; }
    public String getEmployeeCode() { return employeeCode; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getPhone() { return phone; }
    public String getDesignation() { return designation; }
    public LocalDate getJoiningDate() { return joiningDate; }
    public BigDecimal getSalary() { return salary; }
    public String getEmail() { return email; }
    public String getDepartmentName() { return departmentName; }
}
