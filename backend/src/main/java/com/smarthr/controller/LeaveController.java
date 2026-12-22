
package com.smarthr.controller;

import com.smarthr.dto.LeaveRequest;
import com.smarthr.dto.LeaveResponse;
import com.smarthr.enums.LeaveStatus;
import com.smarthr.service.LeaveService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/leaves")
public class LeaveController {

    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    @PostMapping
    public LeaveResponse applyLeave(@RequestBody LeaveRequest request) {
        return leaveService.applyLeave(request);
    }

    @GetMapping
    public List<LeaveResponse> getAllLeaves() {
        return leaveService.getAllLeaves();
    }

    @GetMapping("/employee/{employeeId}")
    public List<LeaveResponse> getEmployeeLeaves(
            @PathVariable Long employeeId) {
        return leaveService.getEmployeeLeaves(employeeId);
    }

    @PutMapping("/{id}/status")
    public LeaveResponse updateStatus(
            @PathVariable Long id,
            @RequestParam LeaveStatus status) {
        return leaveService.updateStatus(id, status);
    }

    @DeleteMapping("/{id}")
    public void deleteLeave(@PathVariable Long id) {
        leaveService.deleteLeave(id);
    }
}
