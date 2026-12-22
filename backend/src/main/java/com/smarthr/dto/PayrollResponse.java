
package com.smarthr.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PayrollResponse {

    private Long id;
    private Long employeeId;
    private String employeeName;
    private Integer payMonth;
    private Integer payYear;
    private BigDecimal basicSalary;
    private BigDecimal allowances;
    private BigDecimal deductions;
    private BigDecimal netSalary;
    private LocalDate paymentDate;
    private String paymentStatus;

    public PayrollResponse(Long id, Long employeeId, String employeeName,
            Integer payMonth, Integer payYear,
            BigDecimal basicSalary, BigDecimal allowances,
            BigDecimal deductions, BigDecimal netSalary,
            LocalDate paymentDate, String paymentStatus) {

        this.id = id;
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.payMonth = payMonth;
        this.payYear = payYear;
        this.basicSalary = basicSalary;
        this.allowances = allowances;
        this.deductions = deductions;
        this.netSalary = netSalary;
        this.paymentDate = paymentDate;
        this.paymentStatus = paymentStatus;
    }

    public Long getId() {
        return id;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public Integer getPayMonth() {
        return payMonth;
    }

    public Integer getPayYear() {
        return payYear;
    }

    public BigDecimal getBasicSalary() {
        return basicSalary;
    }

    public BigDecimal getAllowances() {
        return allowances;
    }

    public BigDecimal getDeductions() {
        return deductions;
    }

    public BigDecimal getNetSalary() {
        return netSalary;
    }

    public LocalDate getPaymentDate() {
        return paymentDate;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }
}
