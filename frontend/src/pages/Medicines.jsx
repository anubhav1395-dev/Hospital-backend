// src/pages/Medicines.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Medicines.css';

export default function Medicines() {
  const [medicines, setMedicines] = useState([]);
  const [formData, setFormData] = useState({ name: '', dosage: '', price: '', stock: '' });
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: '', dosage: '', price: '', stock: '' });

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/medicines');
      setMedicines(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch medicines');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.stock) return;

    try {
      const res = await axios.post('http://localhost:5000/api/medicines', {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
      });
      setMedicines([...medicines, res.data]);
      setFormData({ name: '', dosage: '', price: '', stock: '' });
    } catch (err) {
      console.error(err);
      alert('Failed to add medicine');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this medicine?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/medicines/${id}`);
      setMedicines(medicines.filter(m => m._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete medicine');
    }
  };

  const handleEditClick = (med) => {
    setEditingId(med._id);
    setEditFormData({
      name: med.name,
      dosage: med.dosage,
      price: med.price,
      stock: med.stock,
    });
  };

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

 const handleUpdate = async (med) => {
  const newName = prompt('Enter new name:', med.name);
  const newDosage = prompt('Enter new dosage:', med.dosage);
  const newPrice = prompt('Enter new price:', med.price);
  const newStock = prompt('Enter new stock:', med.stock);

  if (!newName || !newPrice || !newStock) return;

  try {
    const res = await axios.put(`http://localhost:5000/api/medicines/${med._id}`, {
      name: newName,
      dosage: newDosage,
      price: Number(newPrice),
      stock: Number(newStock)
    });

    setMedicines(medicines.map(m => (m._id === med._id ? res.data : m)));
  } catch (err) {
    console.error(err);
    alert('Failed to update medicine');
  }
};


  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <div className="medicines-page">
      <h2 className="page-title">💊 Medicines Inventory</h2>

      {/* Add Medicine Form */}
      <form className="medicine-form" onSubmit={handleAdd}>
        <input
          type="text"
          name="name"
          placeholder="Medicine Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="dosage"
          placeholder="Dosage (e.g., 500mg)"
          value={formData.dosage}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="stock"
          placeholder="Stock Quantity"
          value={formData.stock}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Medicine</button>
      </form>

      {/* Medicines Cards */}
      <div className="medicines-container">
        {medicines.length === 0 ? (
          <p className="no-meds">No medicines available.</p>
        ) : (
          medicines.map((med) => (
            <div className="medicine-card" key={med._id}>
              {editingId === med._id ? (
                <>
                  <input
                    type="text"
                    name="name"
                    value={editFormData.name}
                    onChange={handleEditChange}
                  />
                  <input
                    type="text"
                    name="dosage"
                    value={editFormData.dosage}
                    onChange={handleEditChange}
                  />
                  <input
                    type="number"
                    name="price"
                    value={editFormData.price}
                    onChange={handleEditChange}
                  />
                  <input
                    type="number"
                    name="stock"
                    value={editFormData.stock}
                    onChange={handleEditChange}
                  />
                  <button className="update-btn" onClick={() => handleUpdate(med._id)}>
                    Save
                  </button>
                  <button className="cancel-btn" onClick={handleCancel}>
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <h3>{med.name}</h3>
                  {med.dosage && <p><strong>Dosage:</strong> {med.dosage}</p>}
                  <p><strong>Price:</strong> ${med.price}</p>
                  <p><strong>Stock:</strong> {med.stock}</p>
                  <button className="delete-btn" onClick={() => handleDelete(med._id)}>
                    Delete
                  </button>
                 <button className="update-btn" onClick={() => handleUpdate(med)}>
                    Update
                  </button>

                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
