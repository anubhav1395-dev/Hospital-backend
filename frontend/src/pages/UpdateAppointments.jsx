import React, { useState } from 'react';
import axios from 'axios';
import './AddAppointment.css';

export default function AddAppointment() {
  const [formData, setFormData] = useState({
    name: '',
    dname: '',
    date: '',
    timing: '',
    reason: ''
  });

  const timeSlots = [
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '02:00 PM - 03:00 PM',
    '03:00 PM - 04:00 PM',
    '04:00 PM - 05:00 PM'
  ];

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/appointments', formData);
      alert('Appointment added successfully!');
      setFormData({ name: '', dname: '', date: '', timing: '', reason: '' });
    } catch (err) {
      console.error(err);
      alert('Failed to add appointment');
    }
  };

  return (
    <div className="appointment-page">
      <h2>Add Appointment</h2>
      <form className="appointment-form" onSubmit={handleSubmit}>
        <label>Patient Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter patient name"
          required
        />

        <label>Doctor Name</label>
        <input
          type="text"
          name="dname"
          value={formData.dname}
          onChange={handleChange}
          placeholder="Enter doctor name"
          required
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Time Slot</label>
        <select name="timing" value={formData.timing} onChange={handleChange} required>
          <option value="">Select a time slot</option>
          {timeSlots.map((slot, index) => (
            <option key={index} value={slot}>{slot}</option>
          ))}
        </select>

        <label>Reason</label>
        <textarea
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          placeholder="Enter reason for appointment"
        />

        <button type="submit">Add Appointment</button>
      </form>
    </div>
  );
}
