import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Products.css';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', price: '', quantity: ''});

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch products');
    }
  };

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/products', formData);
      setProducts([...products, res.data]);
      setFormData({ name: '', price: '', quantity: ''});
    } catch (err) {
      console.error(err);
      alert('Failed to add product');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        setProducts(products.filter(p => p._id !== id));
      } catch (err) {
        console.error(err);
        alert('Failed to delete product');
      }
    }
  };
 const handleUpdate = async (p) => {
  const newName = prompt('Enter new name:', p.name);
  const newQuantity = prompt('Enter new Quantity:', p.quantity);
  const newPrice = prompt('Enter new price:', p.price);

  if (!newName || !newPrice || !newQuantity) return;

  try {
    const res = await axios.put(`http://localhost:5000/api/products/${p._id}`, {
      name: newName,
      quantity: newQuantity,
      price: Number(newPrice),
    });

    setProducts(products.map(prod => (prod._id === p._id ? res.data : p)));
  } catch (err) {
    console.error(err);
    alert('Failed to update Products');
  }
};
  return (
    <div className="products-page">
      <h2>Products</h2>

      {/* Add Product Form */}
      <form className="add-product-form" onSubmit={handleAdd}>
        <input type="text" name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} required />
        <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
        <input type="number" name="quantity" placeholder="Quantity" value={formData.quantity} onChange={handleChange} required />
        <button type="submit">Add Product</button>
      </form>

      {/* Product Cards */}
      <div className="products-container">
        {products.map((prod) => (
          <div className="product-card" key={prod._id}>
           
            <h3>{prod.name}</h3>
            <p><strong>Price:</strong> ${prod.price}</p>
            <p><strong>Qty:</strong> {prod.quantity}</p>
            <button className="delete-btn" onClick={() => handleDelete(prod._id)}>Delete</button>
            <button className="update-btn" onClick={() => handleUpdate(prod)}>Update</button>
          </div>

        ))}
      </div>
    </div>
  );
}
