import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./PatientDetails.css";

const PatientDetails = () => {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await api.get(`/users/${id}`);
        setPatient(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching patient details:", error);
        setLoading(false);
      }
    };

    fetchPatient();
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading patient details...</p>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="error-container">
        <h2>Patient not found</h2>
        <button onClick={() => navigate("/dashboard")} className="back-btn">
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="details-container">
      <button className="back-button" onClick={() => navigate("/dashboard")}>
        ← Back to Dashboard
      </button>

      <div className="details-card">
        <div className="details-header-section">
          <div className="details-avatar">
            {patient.name.charAt(0)}
          </div>
          <div className="details-title">
            <h1>{patient.name}</h1>
            <p className="username">@{patient.username}</p>
          </div>
        </div>

        <div className="details-grid">
          <div className="detail-section">
            <h3>
              <span>📧</span> Contact Information
            </h3>
            <div className="detail-items">
              <div className="detail-item">
                <label>Email</label>
                <span>{patient.email}</span>
              </div>
              <div className="detail-item">
                <label>Phone</label>
                <span>{patient.phone}</span>
              </div>
              <div className="detail-item">
                <label>Website</label>
                <span>{patient.website}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>
              <span>📍</span> Address
            </h3>
            <div className="detail-items">
              <div className="detail-item">
                <label>Street</label>
                <span>{patient.address.street}</span>
              </div>
              <div className="detail-item">
                <label>Suite</label>
                <span>{patient.address.suite}</span>
              </div>
              <div className="detail-item">
                <label>City</label>
                <span>{patient.address.city}</span>
              </div>
              <div className="detail-item">
                <label>Zipcode</label>
                <span>{patient.address.zipcode}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>
              <span>🏢</span> Company
            </h3>
            <div className="detail-items">
              <div className="detail-item">
                <label>Company Name</label>
                <span>{patient.company.name}</span>
              </div>
              <div className="detail-item">
                <label>Catch Phrase</label>
                <span>{patient.company.catchPhrase}</span>
              </div>
              <div className="detail-item">
                <label>Business</label>
                <span>{patient.company.bs}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>
              <span>🗺️</span> Geo Location
            </h3>
            <div className="detail-items">
              <div className="detail-item">
                <label>Latitude</label>
                <span>{patient.address.geo.lat}</span>
              </div>
              <div className="detail-item">
                <label>Longitude</label>
                <span>{patient.address.geo.lng}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;