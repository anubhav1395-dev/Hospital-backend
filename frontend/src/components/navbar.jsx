import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (menu) => setOpenDropdown(openDropdown === menu ? null : menu);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  return (
    <nav className="navbar">
      <h1 className="logo">🏥 Hospital Management</h1>
      <ul className="nav-links">
        <li><Link to="/dashboard">Dashboard</Link></li>

        <li>
          <button className="dropbtn" onClick={() => toggleDropdown('patients')}>Patients ▾</button>
          {openDropdown === 'patients' && (
            <ul className="dropdown">
              <li><Link to="/patients" onClick={() => setOpenDropdown(null)}>View Patients</Link></li>
              <li><Link to="/AddPatients" onClick={() => setOpenDropdown(null)}>Add Patient</Link></li>
            </ul>
          )}
        </li>

        <li>
          <button className="dropbtn" onClick={() => toggleDropdown('appointments')}>Appointments ▾</button>
          {openDropdown === 'appointments' && (
            <ul className="dropdown">
              <li><Link to="/appointments" onClick={() => setOpenDropdown(null)}>View Appointments</Link></li>
              <li><Link to="/AddAppointments" onClick={() => setOpenDropdown(null)}>Add Appointment</Link></li>
            </ul>
          )}
        </li>

        <li>
          <button className="dropbtn" onClick={() => toggleDropdown('inventory')}>Inventory ▾</button>
          {openDropdown === 'inventory' && (
            <ul className="dropdown">
              <li><Link to="/products" onClick={() => setOpenDropdown(null)}>Products</Link></li>
              <li><Link to="/medicines" onClick={() => setOpenDropdown(null)}>Medicines</Link></li>
            </ul>
          )}
        </li>

        <li>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </li>
      </ul>
    </nav>
  );
}
