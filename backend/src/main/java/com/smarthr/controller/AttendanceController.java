
package com.smarthr.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.smarthr.dto.AttendanceRequest;
import com.smarthr.dto.AttendanceResponse;
import com.smarthr.service.AttendanceService;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @GetMapping
    public List<AttendanceResponse> getAll() {
        return attendanceService.getAll();
    }

    @GetMapping("/employee/{employeeId}")
    public List<AttendanceResponse> getByEmployee(
            @PathVariable Long employeeId) {
        return attendanceService.getByEmployee(employeeId);
    }

    @PostMapping
    public AttendanceResponse create(
            @RequestBody AttendanceRequest request) {
        return attendanceService.create(request);
    }

    @PutMapping("/{id}")
    public AttendanceResponse update(
            @PathVariable Long id,
            @RequestBody AttendanceRequest request) {
        return attendanceService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        attendanceService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
