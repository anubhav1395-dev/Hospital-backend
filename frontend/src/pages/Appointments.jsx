import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Appointments.css';

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');

  const timeSlots = [
    '09:00 - 10:00',
    '10:00 - 11:00',
    '11:00 - 12:00',
    '13:00 - 14:00',
    '14:00 - 15:00',
    '15:00 - 16:00',
    '16:00 - 17:00'
  ];

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch appointments');
    }
  };

  const handleReschedule = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/appointments/${id}/reschedule`,
        {
          date: newDate,
          time: newTime,
        }
      );
      setAppointments(appointments.map((a) => (a._id === id ? res.data : a)));
      setSelectedId(null);
      setNewDate('');
      setNewTime('');
    } catch (err) {
      console.error(err);
      alert('Failed to reschedule');
    }
  };

  return (
    <div className="appointments-page">
      <h2>Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments available</p>
      ) : (
        <div className="appointments-container">
          {appointments.map((appt) => (
            <div className="appointment-card" key={appt._id}>
              <h3>{appt.name}</h3>
              <p><strong>Doctor:</strong> {appt.dname}</p>
              <p><strong>Date:</strong> {new Date(appt.date).toLocaleDateString()}</p>
              <p><strong>Time Slot:</strong> {appt.timing}</p>
              <p><strong>Reason:</strong> {appt.reason || 'N/A'}</p>

              {selectedId === appt._id ? (
                <div className="reschedule-form">
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                  />
                  <select
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                  >
                    <option value="">Select Time Slot</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                  <button className="save-btn" onClick={() => handleReschedule(appt._id)}>Save</button>
                  <button className="cancel-btn" onClick={() => setSelectedId(null)}>Cancel</button>
                </div>
              ) : (
                <button className="reschedule-btn" onClick={() => setSelectedId(appt._id)}>Reschedule</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}