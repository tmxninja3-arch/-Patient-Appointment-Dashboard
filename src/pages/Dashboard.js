import React, { useState, useEffect, useContext } from "react";
import api from "../services/api";
import { PatientContext } from "../context/PatientContext";
import "./Dashboard.css";

const Dashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(PatientContext);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await api.get("/users");
        setAppointments(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching appointments:", error);
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading appointments...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-text">
          <h1>📊 Dashboard</h1>
          <p>Welcome back, {user.name}! Here are your patient appointments.</p>
        </div>
      </div>

      <div className="stats-container">
        <div className="stat-card stat-total">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>{appointments.length}</h3>
            <p>Total Patients</p>
          </div>
        </div>
        <div className="stat-card stat-active">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <h3>{Math.floor(appointments.length * 0.7)}</h3>
            <p>Active Appointments</p>
          </div>
        </div>
        <div className="stat-card stat-completed">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{Math.floor(appointments.length * 0.3)}</h3>
            <p>Completed</p>
          </div>
        </div>
        <div className="stat-card stat-pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{Math.floor(appointments.length * 0.2)}</h3>
            <p>Pending</p>
          </div>
        </div>
      </div>

      <div className="table-container">
        <div className="table-header">
          <h2>Patient Appointments</h2>
          <span className="badge">{appointments.length} Records</span>
        </div>
        <table className="appointments-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Patient Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((patient, index) => (
              <tr key={patient.id}>
                <td className="row-number">{index + 1}</td>
                <td className="patient-name">
                  <div className="name-avatar">
                    {patient.name.charAt(0)}
                  </div>
                  {patient.name}
                </td>
                <td className="patient-email">{patient.email}</td>
                <td className="patient-phone">{patient.phone}</td>
                <td>
                  <span
                    className={`status-badge ${
                      index % 3 === 0
                        ? "status-completed"
                        : index % 3 === 1
                        ? "status-active"
                        : "status-pending"
                    }`}
                  >
                    {index % 3 === 0
                      ? "Completed"
                      : index % 3 === 1
                      ? "Active"
                      : "Pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;