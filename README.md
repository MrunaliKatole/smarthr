# SmartHR - HR Management System

A full stack HR management system. HR users can manage employees, departments,
attendance, leaves and payroll from one dashboard.

## Features
- JWT login with Spring Security. Only HR users can use the system
- HR sign-up is protected with a secret code
- Employee, Department, Attendance, Leave and Payroll modules
- Dashboard with employee count, today's attendance and pending leaves
- Payroll: net salary = basic salary + allowances - deductions
- Leave requests with Pending, Approved and Rejected status
- Search, pagination, form validation and toast messages in React

## Tech Stack
- Backend: Java 21, Spring Boot, Spring Security, JWT, Spring Data JPA, Hibernate, Flyway
- Frontend: React.js, React Router, Axios
- Database: MySQL

## How to Run
1. Install Java 21, Maven, Node.js and MySQL.
2. Open `backend/src/main/resources/application.yml` and set your MySQL password,
   a JWT secret (at least 32 characters) and an HR secret code.
3. Start the backend:
   ```
   cd backend
   mvn spring-boot:run
   ```
4. Start the frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
5. Open http://localhost:5173, click Create Account and sign up using the HR secret code.

API docs (Swagger): http://localhost:8080/swagger-ui/index.html
## Screenshots

![Dashboard](Screenshots/Dashboard.png)

![Employees](Screenshots/Employee.png)

![Attendance](Screenshots/Attendance.png)

![Payroll](Screenshots/Payroll.png)
