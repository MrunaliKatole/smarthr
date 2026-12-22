
package com.smarthr.repository;

import com.smarthr.entity.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LeaveRequestRepository
        extends JpaRepository<LeaveRequest, Long> {
	long countByStatus(String status);
    List<LeaveRequest> findByEmployee_Id(Long employeeId);
}
