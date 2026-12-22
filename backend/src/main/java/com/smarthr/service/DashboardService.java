
package com.smarthr.service;

import java.time.LocalDate;

import org.springframework.stereotype.Service;

import com.smarthr.dto.DashboardResponse;
import com.smarthr.repository.EmployeeRepository;
import com.smarthr.repository.DepartmentRepository;
import com.smarthr.repository.AttendanceRepository;
import com.smarthr.repository.LeaveRequestRepository;
import com.smarthr.repository.PayrollRepository;

@Service
public class DashboardService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final AttendanceRepository attendanceRepository;
    private final LeaveRequestRepository leaveRequestRepository;
    private final PayrollRepository payrollRepository;

    public DashboardService(
            EmployeeRepository employeeRepository,
            DepartmentRepository departmentRepository,
            AttendanceRepository attendanceRepository,
            LeaveRequestRepository leaveRequestRepository,
            PayrollRepository payrollRepository) {

        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
        this.attendanceRepository = attendanceRepository;
        this.leaveRequestRepository = leaveRequestRepository;
        this.payrollRepository = payrollRepository;
    }

    public DashboardResponse getDashboard() {

        long employees = employeeRepository.count();

        long departments = departmentRepository.count();

        long present = attendanceRepository
                .countByAttendanceDateAndStatus(
                        LocalDate.now(), "PRESENT");

        long pendingLeaves =
                leaveRequestRepository.countByStatus("PENDING");

        long payrolls = payrollRepository.count();

        return new DashboardResponse(
                employees,
                departments,
                present,
                pendingLeaves,
                payrolls
        );
    }
}
