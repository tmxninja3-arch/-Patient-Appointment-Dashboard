import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PatientContext } from "../context/PatientContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(PatientContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user.isLoggedIn) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-icon">🏥</span>
        <h2>Healthcare Dashboard</h2>
      </div>

      <div className="navbar-links">
        <Link to="/dashboard" className="nav-link">
          <span className="link-icon">📊</span>
          Dashboard
        </Link>
        <Link to="/patients" className="nav-link">
          <span className="link-icon">👥</span>
          Patients
        </Link>
        <Link to="/performance-test" className="nav-link">
          <span className="link-icon">⚡</span>
          Performance Test
        </Link>
      </div>

      <div className="navbar-user">
        <div className="user-info">
          <span className="user-avatar">👤</span>
          <span className="welcome-text">Welcome Patient: {user.name}</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;