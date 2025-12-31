import React from "react";

const Doctors = () => {
  const doctors = [
    { id: 1, name: "Dr. Patel", specialty: "Cardiologist" },
    { id: 2, name: "Dr. Sharma", specialty: "Dermatologist" },
  ];

  return (
    <div className="container">
      <h2>Doctors List</h2>
      <table className="table">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Specialty</th></tr>
        </thead>
        <tbody>
          {doctors.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td><td>{d.name}</td><td>{d.specialty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Doctors;