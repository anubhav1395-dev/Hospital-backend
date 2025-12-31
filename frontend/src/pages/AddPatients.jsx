import React, { useState } from 'react';
import axios from 'axios';
import './AddPatients.css';

export default function AddPatient() {
  const [formData, setFormData] = useState({ name: '',age: '', gender: '',contact: ''});
  const handleChange = (e) => {setFormData({...formData, [e.target.name]: e.target.value}); };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/patients', formData);
      alert('Patient added successfully!');
      setFormData({ name: '', age: '', gender: '', contact: '' });
    } catch (err) {
      console.error(err);
      alert('Failed to add patient');
    }
  };
  return (
    <div className="add-patient-page">
      <h2>Add New Patient</h2>
      <form className="add-patient-form" onSubmit={handleSubmit}>
        <label>Patient Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter patient's name"
          required
        />
        <label>Age</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter age"
          required
        />
        <label>Gender</label>
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <label>Contact</label>
        <input
          type="text"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          placeholder="Enter contact number"
          required
        />
        <button type="submit">Add Patient</button>
      </form>
    </div>
  );
}
