import React from "react";

function Dashboard() {
  return (
    <div>
      {/* Header */}
      <header>
        <h1>🏥 Hospital Management System</h1>
      </header>

      {/* Dashboard */}
      <main>
        <div className="card">
          <h2>Patients</h2>
          <p>View, Add, and Manage Patients</p>
          <button>Manage Patients</button>
        </div>

        <div className="card">
          <h2>Doctors</h2>
          <p>View, Add, and Manage Doctors</p>
          <button>Manage Doctors</button>
        </div>

        <div className="card">
          <h2>Appointments</h2>
          <p>Schedule and Track Appointments</p>
          <button>Manage Appointments</button>
        </div>

        <div className="card">
          <h2>Billing</h2>
          <p>Track and Generate Bills</p>
          <button>Manage Billing</button>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
