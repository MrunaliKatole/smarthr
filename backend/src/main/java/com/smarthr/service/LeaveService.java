
package com.smarthr.service;

import com.smarthr.dto.LeaveResponse;
import com.smarthr.entity.Employee;
import com.smarthr.entity.LeaveType;
import com.smarthr.entity.LeaveRequest;
import com.smarthr.enums.LeaveStatus;
import com.smarthr.repository.EmployeeRepository;
import com.smarthr.repository.LeaveRequestRepository;
import com.smarthr.repository.LeaveTypeRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LeaveService {

    private final LeaveRequestRepository leaveRepository;
    private final EmployeeRepository employeeRepository;
    private final LeaveTypeRepository leaveTypeRepository;

    public LeaveService(LeaveRequestRepository leaveRepository,
            EmployeeRepository employeeRepository,
            LeaveTypeRepository leaveTypeRepository) {
        this.leaveRepository = leaveRepository;
        this.employeeRepository = employeeRepository;
        this.leaveTypeRepository = leaveTypeRepository;
    }

    public LeaveResponse applyLeave(
            com.smarthr.dto.LeaveRequest request) {

        if (request.getStartDate().isAfter(request.getEndDate())) {
            throw new RuntimeException("Invalid leave dates");
        }

        Employee employee = employeeRepository
                .findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        LeaveType leaveType = leaveTypeRepository
                .findById(request.getLeaveTypeId())
                .orElseThrow(() -> new RuntimeException("Leave type not found"));

        LeaveRequest leave = new LeaveRequest();
        leave.setEmployee(employee);
        leave.setLeaveType(leaveType);
        leave.setStartDate(request.getStartDate());
        leave.setEndDate(request.getEndDate());
        leave.setReason(request.getReason());
        leave.setStatus(LeaveStatus.PENDING.name());

        return mapResponse(leaveRepository.save(leave));
    }

    public List<LeaveResponse> getAllLeaves() {
        return leaveRepository.findAll()
                .stream().map(this::mapResponse).toList();
    }

    public List<LeaveResponse> getEmployeeLeaves(Long employeeId) {
        return leaveRepository.findByEmployee_Id(employeeId)
                .stream().map(this::mapResponse).toList();
    }

    public LeaveResponse updateStatus(Long id, LeaveStatus status) {
        LeaveRequest leave = leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));

        leave.setStatus(status.name());
        return mapResponse(leaveRepository.save(leave));
    }

    public void deleteLeave(Long id) {
        leaveRepository.deleteById(id);
    }

    private LeaveResponse mapResponse(LeaveRequest leave) {
        return new LeaveResponse(
                leave.getId(),
                leave.getEmployee().getId(),
                leave.getEmployee().getFirstName() + " "
                        + leave.getEmployee().getLastName(),
                leave.getLeaveType().getName(),
                leave.getStartDate(),
                leave.getEndDate(),
                leave.getReason(),
                leave.getStatus()
        );
    }
}
