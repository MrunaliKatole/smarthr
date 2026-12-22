import { useEffect, useState } from "react";
import api from "../services/api";
import "./Attendance.css";

const emptyForm = {
  employeeId: "",
  attendanceDate: "",
  checkIn: "",
  checkOut: "",
  status: "PRESENT"
};

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAttendance = () => {
    api.get("/attendance")
      .then((res) => setAttendance(Array.isArray(res.data) ? res.data : []))
      .catch((err) => {
        console.error(err);
        setError("Attendance data load nahi hua.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAttendance();
    api.get("/employees")
      .then((res) => setEmployees(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/attendance", {
        employeeId: Number(form.employeeId),
        attendanceDate: form.attendanceDate,
        checkIn: form.checkIn || null,
        checkOut: form.checkOut || null,
        status: form.status
      });

      alert("Attendance added successfully!");
      setForm(emptyForm);
      loadAttendance();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.status === 500
          ? "Is employee ki attendance is date par pehle se maujood hai."
          : err.response?.data?.message || "Attendance add nahi hui."
      );
    }
  };

  const deleteAttendance = async (id) => {
    if (!window.confirm("Ye record delete karna hai?")) return;

    try {
      await api.delete(`/attendance/${id}`);
      loadAttendance();
    } catch (err) {
      console.error(err);
      alert("Delete nahi hua.");
    }
  };

  return (
    <div className="attendance-page">
      <h1>Attendance Management</h1>
      <p>Mark and view employee attendance</p>

      <form className="attendance-form" onSubmit={handleSubmit}>
        <h2>Mark Attendance</h2>

        <select
          name="employeeId"
          value={form.employeeId}
          onChange={handleChange}
          required
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.employeeCode} - {emp.firstName} {emp.lastName}
            </option>
          ))}
        </select>

        <label>
          Date
          <input
            type="date"
            name="attendanceDate"
            value={form.attendanceDate}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Check-in
          <input
            type="time"
            name="checkIn"
            value={form.checkIn}
            onChange={handleChange}
          />
        </label>

        <label>
          Check-out
          <input
            type="time"
            name="checkOut"
            value={form.checkOut}
            onChange={handleChange}
          />
        </label>

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="PRESENT">PRESENT</option>
          <option value="ABSENT">ABSENT</option>
          <option value="LATE">LATE</option>
          <option value="HALF_DAY">HALF DAY</option>
        </select>

        <button type="submit">Add Attendance</button>
      </form>

      <div className="attendance-card">
        <h2>Attendance Records</h2>

        {loading && <p>Loading attendance...</p>}
        {error && <p className="attendance-error">{error}</p>}

        {!loading && !error && attendance.length === 0 && (
          <p>No attendance records found.</p>
        )}

        {attendance.length > 0 && (
          <div className="attendance-table">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Date</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {attendance.map((rec) => (
                  <tr key={rec.id}>
                    <td>{rec.employeeName}</td>
                    <td>{rec.attendanceDate}</td>
                    <td>{rec.checkIn || "-"}</td>
                    <td>{rec.checkOut || "-"}</td>
                    <td>{rec.status}</td>
                    <td>
                      <button
                        className="attendance-delete"
                        onClick={() => deleteAttendance(rec.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Attendance;