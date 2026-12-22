import { useEffect, useState } from "react";
import api from "../services/api";
import "./Employees.css";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    email: "",
    departmentId: "",
    employeeCode: "",
    firstName: "",
    lastName: "",
    phone: "",
    designation: "",
    joiningDate: "",
    salary: ""
  });

  const loadEmployees = () => {
    api.get("/employees")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error("Employees load error:", err));
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/employees", {
        ...form,
        departmentId: Number(form.departmentId),
        salary: Number(form.salary)
      });

      alert("Employee added successfully!");
      setForm({
        email: "",
        departmentId: "",
        employeeCode: "",
        firstName: "",
        lastName: "",
        phone: "",
        designation: "",
        joiningDate: "",
        salary: ""
      });
      loadEmployees();
    } catch (err) {
  console.error("Employee Add Error:", err.response?.data || err);
  alert(
    err.response?.data?.message ||
    `Employee add failed. Status: ${err.response?.status || "Unknown"}`
  );
}
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      await api.delete(`/employees/${id}`);
      loadEmployees();
    } catch (err) {
      alert("Employee delete Error.");
      console.error(err);
    }
  };

  return (
    <div className="employee-page">
      <h1>Employee Management</h1>

      <form className="employee-form" onSubmit={handleSubmit}>
        <h2>Add New Employee</h2>

        {Object.keys(form).map((field) => (
          <input
            key={field}
            name={field}
            placeholder={field}
            type={
              field === "joiningDate" ? "date" :
              field === "email" ? "email" :
              field === "salary" || field === "departmentId"
                ? "number" : "text"
            }
            value={form[field]}
            onChange={handleChange}
            required
          />
        ))}

        <button type="submit">Add Employee</button>
      </form>

      <h2>Employee List</h2>

      <div className="employee-table">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Phone</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.employeeCode}</td>
                <td>{emp.firstName} {emp.lastName}</td>
                <td>{emp.designation}</td>
                <td>{emp.phone}</td>
                <td>{emp.salary}</td>
                <td>
                  <button onClick={() => deleteEmployee(emp.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {employees.length === 0 && <p>No employees found.</p>}
      </div>
    </div>
  );
}

export default Employees;