import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Patients.css';

export default function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/patients');
      setPatients(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch patients');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      try {
        await axios.delete(`http://localhost:5000/api/patients/${id}`);
        setPatients(patients.filter((patient) => patient._id !== id));
      } catch (err) {
        console.error(err);
        alert('Failed to delete patient');
      }
    }
  };

  return (
    <div className="patients-page">
      <h2>Patients</h2>
      {patients.length === 0 ? (
        <p>No patients available</p>
      ) : (
        <div className="patients-container">
          {patients.map((patient) => (
            <div className="patient-card" key={patient._id}>
              <h3>{patient.name}</h3>
              <p><strong>Age:</strong> {patient.age}</p>
              <p><strong>Gender:</strong> {patient.gender}</p>
              <p><strong>Contact:</strong> {patient.contact}</p>
              <button
                className="delete-btn"
                onClick={() => handleDelete(patient._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
