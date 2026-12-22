import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password
      });

      const token = response.data.token;

      if (!token) {
        throw new Error("Login response mein token nahi mila.");
      }

      localStorage.setItem("token", token);
      window.location.href = "/dashboard";

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="brand">
          <div className="brand-logo">S</div>
          <span>SmartHR</span>
        </div>

        <div className="welcome-text">
          <h1>Manage your people.<br />Grow your business.</h1>
          <p>
            One smart platform to manage employees,
            attendance, leaves and payroll.
          </p>
        </div>

        <div className="login-footer">
          SmartHR Management System
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>Welcome Back!</h2>
          <p className="subtitle">
            Please sign in to your account.
          </p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="signup-text">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>

          <p className="bottom-text">
            Secure Employee Management Portal
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;