
package com.smarthr.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smarthr.entity.Attendance;

public interface AttendanceRepository
        extends JpaRepository<Attendance, Long> {
	long countByAttendanceDateAndStatus(
	        LocalDate attendanceDate, String status);
    List<Attendance> findByEmployee_Id(Long employeeId);

    boolean existsByEmployee_IdAndAttendanceDateAndIdNot(
            Long employeeId, LocalDate attendanceDate, Long id);
}
