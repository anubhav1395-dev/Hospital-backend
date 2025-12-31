import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import AddPatient from './pages/AddPatients';
import Appointments from './pages/Appointments';
import AddAppointment from './pages/AddApointments';
import Products from './pages/Products';
import Medicines from './pages/Medicines';
import PrivateRoute from './PrivateRoute';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Home from './pages/Home';
import './App.css';

function Navbar() {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <nav className="navbar">
      <h1 className="logo">🏥 Hospital Management</h1>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>

        {/* Patients Dropdown */}
        <li>
          <button className="dropbtn" onClick={() => toggleDropdown('patients')}>
            Patients ▾
          </button>
          {openDropdown === 'patients' && (
            <ul className="dropdown">
              <li><Link to="/patients" onClick={() => setOpenDropdown(null)}>View Patients</Link></li>
              <li><Link to="/AddPatients" onClick={() => setOpenDropdown(null)}>Add Patient</Link></li>
            </ul>
          )}
        </li>

        {/* Appointments Dropdown */}
        <li>
          <button className="dropbtn" onClick={() => toggleDropdown('appointments')}>
            Appointments ▾
          </button>
          {openDropdown === 'appointments' && (
            <ul className="dropdown">
              <li><Link to="/appointments" onClick={() => setOpenDropdown(null)}>View Appointments</Link></li>
              <li><Link to="/AddAppointments" onClick={() => setOpenDropdown(null)}>Add Appointment</Link></li>
            </ul>
          )}
        </li>

        {/* Inventory Dropdown */}
        <li>
          <button className="dropbtn" onClick={() => toggleDropdown('inventory')}>
            Inventory ▾
          </button>
          {openDropdown === 'inventory' && (
            <ul className="dropdown">
              <li><Link to="/products" onClick={() => setOpenDropdown(null)}>Products</Link></li>
              <li><Link to="/medicines" onClick={() => setOpenDropdown(null)}>Medicines</Link></li>
            </ul>
          )}
        </li>

        <li><button className="logout-btn" onClick={logout}>Logout</button></li>
      </ul>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />   {/* 👈 Now Home is your front page */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Protected Routes with Navbar */}
        <Route
          path="*"
          element={
            <PrivateRoute>
              <Navbar />
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/patients" element={<Patients />} />
                <Route path="/AddPatients" element={<AddPatient />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/AddAppointments" element={<AddAppointment />} />
                <Route path="/products" element={<Products />} />
                <Route path="/medicines" element={<Medicines />} />
              </Routes>
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
