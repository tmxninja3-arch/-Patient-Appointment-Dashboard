import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Patients.css";

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await api.get("/users");
        setPatients(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching patients:", error);
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleView = (id) => {
    navigate(`/patient-details/${id}`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading patients...</p>
      </div>
    );
  }

  return (
    <div className="patients-container">
      <div className="patients-header">
        <div>
          <h1>👥 Patient List</h1>
          <p>View and manage all registered patients</p>
        </div>
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="patients-grid">
        {filteredPatients.map((patient) => (
          <div className="patient-card" key={patient.id}>
            <div className="card-avatar">
              <div className="avatar-circle">
                {patient.name.charAt(0)}
              </div>
            </div>
            <div className="card-info">
              <h3>{patient.name}</h3>
              <p className="card-email">
                <span>📧</span> {patient.email}
              </p>
              <p className="card-company">
                <span>🏢</span> {patient.company.name}
              </p>
            </div>
            <button
              className="view-btn"
              onClick={() => handleView(patient.id)}
            >
              View Details →
            </button>
          </div>
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <div className="no-results">
          <h3>No patients found</h3>
          <p>Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default Patients;