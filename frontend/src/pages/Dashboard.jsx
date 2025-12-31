// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import "./Dashboard.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const patientsRes = await axios.get("http://localhost:5000/api/patients");
      const appointmentsRes = await axios.get(
        "http://localhost:5000/api/appointments"
      );
      const medicinesRes = await axios.get("http://localhost:5000/api/medicines");

      setPatients(patientsRes.data);
      setAppointments(appointmentsRes.data);
      setMedicines(medicinesRes.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch data");
    }
  };

  // Chart Data
  const appointmentDates = appointments.map((a) =>
    new Date(a.date).toLocaleDateString()
  );
  const appointmentCounts = appointmentDates.reduce((acc, date) => {
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});

  const barData = {
    labels: Object.keys(appointmentCounts),
    datasets: [
      {
        label: "Appointments per Day",
        data: Object.values(appointmentCounts),
        backgroundColor: "rgba(54,162,235,0.7)",
      },
    ],
  };

  const lowStockMedicines = medicines.filter((m) => parseInt(m.stock) < 5);

  const medicineStockData = {
    labels: medicines.map((m) => m.name),
    datasets: [
      {
        label: "Stock Quantity",
        data: medicines.map((m) => parseInt(m.stock)),
        backgroundColor: medicines.map((m) =>
          parseInt(m.stock) < 5 ? "rgba(255,99,132,0.7)" : "rgba(75,192,192,0.7)"
        ),
      },
    ],
  };

  // Simulated Revenue Data (just for visualization)
  const revenueData = {
    labels: Object.keys(appointmentCounts),
    datasets: [
      {
        label: "Revenue ($)",
        data: Object.values(appointmentCounts).map((c) => c * 50), // assume $50 per appointment
        borderColor: "rgba(255,206,86,1)",
        backgroundColor: "rgba(255,206,86,0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const overdueAppointments = appointments.filter(
    (a) => new Date(a.date) < new Date()
  );

  return (
    <div className="dashboard">
      <h1>📊 Hospital Dashboard</h1>

      {/* Summary Cards */}
      <div className="cards">
        <div className="card blue">
          <h3>Total Patients</h3>
          <p>{patients.length}</p>
        </div>
        <div className="card green">
          <h3>Total Appointments</h3>
          <p>{appointments.length}</p>
        </div>
        <div className="card orange">
          <h3>Total Medicines</h3>
          <p>{medicines.length}</p>
        </div>
        <div className="card red">
          <h3>Low Stock Medicines</h3>
          <p>{lowStockMedicines.length}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts">
        <div className="chart-card">
          <h3>Appointments per Day</h3>
          <Bar data={barData} />
        </div>
        <div className="chart-card">
          <h3>Medicine Stock Levels</h3>
          <Bar data={medicineStockData} />
        </div>
        <div className="chart-card">
          <h3>Revenue Overview</h3>
          <Line data={revenueData} />
        </div>
      </div>

      {/* Alerts */}
      <div className="alerts">
        <div className="alert low-stock">
          <h3>⚠️ Low Stock Medicines</h3>
          {lowStockMedicines.length === 0 ? (
            <p>All medicines sufficiently stocked</p>
          ) : (
            <ul>
              {lowStockMedicines.map((m) => (
                <li key={m._id}>
                  {m.name} - {m.stock} left
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="alert overdue">
          <h3>⏰ Overdue Appointments</h3>
          {overdueAppointments.length === 0 ? (
            <p>No overdue appointments</p>
          ) : (
            <ul>
              {overdueAppointments.map((a) => (
                <li key={a._id}>
                  {a.name} with Dr. {a.dname} on{" "}
                  {new Date(a.date).toLocaleString()}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
