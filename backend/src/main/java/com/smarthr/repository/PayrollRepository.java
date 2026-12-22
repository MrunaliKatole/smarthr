package com.smarthr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smarthr.entity.Payroll;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {

}