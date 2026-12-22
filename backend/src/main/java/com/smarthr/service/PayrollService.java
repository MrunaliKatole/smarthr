
package com.smarthr.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;

import com.smarthr.dto.PayrollRequest;
import com.smarthr.dto.PayrollResponse;
import com.smarthr.entity.Employee;
import com.smarthr.entity.Payroll;
import com.smarthr.repository.EmployeeRepository;
import com.smarthr.repository.PayrollRepository;

@Service
public class PayrollService {

    private final PayrollRepository payrollRepository;
    private final EmployeeRepository employeeRepository;

    public PayrollService(PayrollRepository payrollRepository,
                          EmployeeRepository employeeRepository) {
        this.payrollRepository = payrollRepository;
        this.employeeRepository = employeeRepository;
    }

    public PayrollResponse createPayroll(PayrollRequest request) {

        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        Payroll payroll = new Payroll();

        payroll.setEmployee(employee);
        payroll.setPayMonth(request.getPayMonth());
        payroll.setPayYear(request.getPayYear());
        payroll.setBasicSalary(request.getBasicSalary());

        BigDecimal allowances = request.getAllowances() == null
                ? BigDecimal.ZERO : request.getAllowances();

        BigDecimal deductions = request.getDeductions() == null
                ? BigDecimal.ZERO : request.getDeductions();

        payroll.setAllowances(allowances);
        payroll.setDeductions(deductions);

        BigDecimal netSalary = request.getBasicSalary()
                .add(allowances)
                .subtract(deductions);

        payroll.setNetSalary(netSalary);
        payroll.setPaymentDate(request.getPaymentDate());
        payroll.setPaymentStatus(request.getPaymentStatus());

        Payroll saved = payrollRepository.save(payroll);

        return mapToResponse(saved);
    }

    public List<PayrollResponse> getAllPayrolls() {
        return payrollRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public PayrollResponse getPayrollById(Long id) {
        Payroll payroll = payrollRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payroll not found"));

        return mapToResponse(payroll);
    }

    public PayrollResponse updatePayroll(Long id, PayrollRequest request) {

        Payroll payroll = payrollRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payroll not found"));

        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        payroll.setEmployee(employee);
        payroll.setPayMonth(request.getPayMonth());
        payroll.setPayYear(request.getPayYear());
        payroll.setBasicSalary(request.getBasicSalary());

        BigDecimal allowances = request.getAllowances() == null
                ? BigDecimal.ZERO : request.getAllowances();

        BigDecimal deductions = request.getDeductions() == null
                ? BigDecimal.ZERO : request.getDeductions();

        payroll.setAllowances(allowances);
        payroll.setDeductions(deductions);

        payroll.setNetSalary(request.getBasicSalary()
                .add(allowances)
                .subtract(deductions));

        payroll.setPaymentDate(request.getPaymentDate());
        payroll.setPaymentStatus(request.getPaymentStatus());

        Payroll updated = payrollRepository.save(payroll);

        return mapToResponse(updated);
    }

    public void deletePayroll(Long id) {
        Payroll payroll = payrollRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payroll not found"));

        payrollRepository.delete(payroll);
    }

    private PayrollResponse mapToResponse(Payroll payroll) {

        String employeeName = payroll.getEmployee().getFirstName()
                + " " + payroll.getEmployee().getLastName();

        return new PayrollResponse(
                payroll.getId(),
                payroll.getEmployee().getId(),
                employeeName,
                payroll.getPayMonth(),
                payroll.getPayYear(),
                payroll.getBasicSalary(),
                payroll.getAllowances(),
                payroll.getDeductions(),
                payroll.getNetSalary(),
                payroll.getPaymentDate(),
                payroll.getPaymentStatus()
        );
    }
}
