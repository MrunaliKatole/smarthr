
package com.smarthr.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smarthr.dto.PayrollRequest;
import com.smarthr.dto.PayrollResponse;
import com.smarthr.service.PayrollService;

@RestController
@RequestMapping("/api/payroll")
public class PayrollController {

    private final PayrollService payrollService;

    public PayrollController(PayrollService payrollService) {
        this.payrollService = payrollService;
    }

    @PostMapping
    public PayrollResponse createPayroll(@RequestBody PayrollRequest request) {
        return payrollService.createPayroll(request);
    }

    @GetMapping
    public List<PayrollResponse> getAllPayrolls() {
        return payrollService.getAllPayrolls();
    }

    @GetMapping("/{id}")
    public PayrollResponse getPayrollById(@PathVariable Long id) {
        return payrollService.getPayrollById(id);
    }

    @PutMapping("/{id}")
    public PayrollResponse updatePayroll(
            @PathVariable Long id,
            @RequestBody PayrollRequest request) {
        return payrollService.updatePayroll(id, request);
    }

    @DeleteMapping("/{id}")
    public String deletePayroll(@PathVariable Long id) {
        payrollService.deletePayroll(id);
        return "Payroll deleted successfully";
    }
}
