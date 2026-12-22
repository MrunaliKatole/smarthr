import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    secretCode: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/auth/register", {
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        secretCode: form.secretCode.trim()
      });

      alert("Registration successful! Please login.");
      navigate("/");
    } catch (err) {
      const status = err.response?.status;

      if (!err.response) {
        setError("Backend se connection nahi ho raha. Backend chal raha hai?");
      } else if (status === 403) {
        setError("Invalid HR secret code.");
      } else if (status === 500) {
        setError("Ye email pehle se registered hai. Dusra email use karo.");
      } else if (status === 400) {
        setError("Details check karo (password kam se kam 8 characters).");
      } else {
        setError("Registration failed. Status: " + status);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-brand">
        <div className="register-logo">S</div>
        <h1>SmartHR</h1>
        <p>Smarter people management starts here.</p>
        <div className="brand-decoration">✦</div>
      </div>

      <div className="register-form-area">
        <form className="register-card" onSubmit={handleSubmit} autoComplete="off">
          <span className="register-tag">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="register-subtitle">
            Join SmartHR and manage your workforce efficiently.
          </p>

          {error && <div className="register-error">{String(error)}</div>}

          <label>Full Name</label>
          <input
            name="fullName"
            type="text"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
            required
          />

          <label>Work Email</label>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            minLength={8}
            required
          />

          <label>Confirm Password</label>
          <input
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            value={form.confirmPassword}
            onChange={handleChange}
            minLength={8}
            required
          />

          <label>HR Secret Code</label>
          <input
            name="secretCode"
            type="text"
            autoComplete="off"
            placeholder="Enter HR secret code"
            value={form.secretCode}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account →"}
          </button>

          <div className="register-login">
            Already have an account? <Link to="/">Sign in</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;