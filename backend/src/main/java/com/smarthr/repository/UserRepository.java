package com.smarthr.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.smarthr.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    // Users who do not have an employee profile yet
    @Query("select u from User u where u.id not in "
         + "(select e.user.id from Employee e where e.user is not null) "
         + "order by u.fullName")
    List<User> findUsersWithoutEmployee();
}