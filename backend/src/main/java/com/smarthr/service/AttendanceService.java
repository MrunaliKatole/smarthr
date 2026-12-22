
package com.smarthr.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.smarthr.dto.AttendanceRequest;
import com.smarthr.dto.AttendanceResponse;
import com.smarthr.entity.Attendance;
import com.smarthr.entity.Employee;
import com.smarthr.repository.AttendanceRepository;
import com.smarthr.repository.EmployeeRepository;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            EmployeeRepository employeeRepository) {
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    private AttendanceResponse convert(Attendance a) {
        Employee e = a.getEmployee();

        return new AttendanceResponse(
            a.getId(),
            e.getId(),
            e.getFirstName() + " " + e.getLastName(),
            a.getAttendanceDate(),
            a.getCheckIn(),
            a.getCheckOut(),
            a.getStatus()
        );
    }

    public List<AttendanceResponse> getAll() {
        return attendanceRepository.findAll()
                .stream().map(this::convert).toList();
    }

    public List<AttendanceResponse> getByEmployee(Long employeeId) {
        return attendanceRepository.findByEmployee_Id(employeeId)
                .stream().map(this::convert).toList();
    }

    public AttendanceResponse create(AttendanceRequest request) {

        Employee employee = employeeRepository.findById(
                request.getEmployeeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Employee not found"));

        Attendance attendance = new Attendance();
        attendance.setEmployee(employee);
        attendance.setAttendanceDate(request.getAttendanceDate());
        attendance.setCheckIn(request.getCheckIn());
        attendance.setCheckOut(request.getCheckOut());
        attendance.setStatus(request.getStatus());

        return convert(attendanceRepository.save(attendance));
    }

    public AttendanceResponse update(Long id, AttendanceRequest request) {

        Attendance attendance = attendanceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Attendance not found"));

        Employee employee = employeeRepository.findById(
                request.getEmployeeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Employee not found"));

        attendance.setEmployee(employee);
        attendance.setAttendanceDate(request.getAttendanceDate());
        attendance.setCheckIn(request.getCheckIn());
        attendance.setCheckOut(request.getCheckOut());
        attendance.setStatus(request.getStatus());

        return convert(attendanceRepository.save(attendance));
    }

    public void delete(Long id) {
        Attendance attendance = attendanceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Attendance not found"));

        attendanceRepository.delete(attendance);
    }
}
