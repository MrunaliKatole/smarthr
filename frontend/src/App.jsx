import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";
import ProtectedRoute from "./components/ProtectedRoute";

const guard = (page) => <ProtectedRoute>{page}</ProtectedRoute>;

function App() {
  return (
    <BrowserRouter>
    <Toaster position="top-right" toastOptions={{ style: { fontSize: "14px" } }} />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={guard(<Dashboard />)} />
        <Route path="/employees" element={guard(<Employees />)} />
        <Route path="/departments" element={guard(<Departments />)} />
        <Route path="/attendance" element={guard(<Attendance />)} />
        <Route path="/leaves" element={guard(<Leave />)} />
        <Route path="/payroll" element={guard(<Payroll />)} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;