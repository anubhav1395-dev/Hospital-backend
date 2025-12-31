// src/pages/Home.jsx
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const token = localStorage.getItem("token");

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>🏥 Smart Hospital Management System</h1>
          <p>
            Streamline patient care, appointments, doctors, and records —
            all in one easy-to-use platform.
          </p>
          {token ? (
            <Link to="/dashboard" className="btn">
              Go to Dashboard →
            </Link>
          ) : (
            <div className="hero-buttons">
              <Link to="/login" className="btn">
                Login →
              </Link>
              <Link to="/signup" className="btn btn-light">
                Sign Up →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>🚀 Why Choose Our HMS?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Appointment Booking</h3>
            <p>Patients can book and track appointments seamlessly.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👩‍⚕️</div>
            <h3>Doctor Management</h3>
            <p>Keep track of doctors, their schedules, and specialties.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Analytics Dashboard</h3>
            <p>Monitor patients, revenue, and hospital performance in real time.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>💡 Ready to Get Started?</h2>
        <p>Start managing your hospital efficiently with our powerful HMS.</p>
        {token ? (
          <Link to="/appointments" className="btn btn-light">
            Book an Appointment →
          </Link>
        ) : (
          <Link to="/login" className="btn btn-light">
            Login to Book →
          </Link>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Smart HMS. All rights reserved.</p>
      </footer>
    </div>
  );
}
