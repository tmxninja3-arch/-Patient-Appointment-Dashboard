import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PatientContext } from "../context/PatientContext";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [showError, setShowError] = useState(false);

  const { login } = useContext(PatientContext);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email format is invalid";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 4) {
      newErrors.password = "Password must be at least 4 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowError(false);

    if (!validate()) return;

    if (email === "patient@test.com" && password === "123456") {
      login("John", email);
      navigate("/dashboard");
    } else {
      setShowError(true);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-left-content">
          <h1>🏥</h1>
          <h2>Healthcare Patient Portal</h2>
          <p>Manage your appointments, view patient records, and track your healthcare journey all in one place.</p>
          <div className="features-list">
            <div className="feature-item">
              <span>📅</span>
              <span>Appointment Management</span>
            </div>
            <div className="feature-item">
              <span>👥</span>
              <span>Patient Records</span>
            </div>
            <div className="feature-item">
              <span>⚡</span>
              <span>Real-time Updates</span>
            </div>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Sign in to your account</p>
          </div>

          {showError && (
            <div className="error-banner">
              <span>⚠️</span>
              Invalid credentials! Use patient@test.com / 123456
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">
                <span className="label-icon">📧</span>
                Email Address
              </label>
              <input
                type="text"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={errors.email ? "input-error" : ""}
              />
              {errors.email && (
                <span className="field-error">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <span className="label-icon">🔒</span>
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={errors.password ? "input-error" : ""}
              />
              {errors.password && (
                <span className="field-error">{errors.password}</span>
              )}
            </div>

            <button type="submit" className="login-btn">
              Sign In
            </button>
          </form>

          <div className="login-footer">
            <p>Demo Credentials:</p>
            <code>patient@test.com / 123456</code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;