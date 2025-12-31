// seed.js
const mongoose = require('mongoose');
require('dotenv').config();

// connect to Mongo
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB Connected for seeding'))
  .catch(err => console.error(err));

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  quantity: Number,
});
const Product = mongoose.model('Product', ProductSchema);

const MedicineSchema = new mongoose.Schema({
  name: String,
  dosage: String,
  stock: Number,
});
const Medicine = mongoose.model('Medicine', MedicineSchema);

// demo data
const products = [
  { name: 'Stethoscope', price: 2500, quantity: 10 },
  { name: 'Thermometer', price: 150, quantity: 20 },
  { name: 'Blood Pressure Monitor', price: 1800, quantity: 5 }
];

const medicines = [
  { name: 'Paracetamol', dosage: '500mg', stock: 100 },
  { name: 'Ibuprofen', dosage: '400mg', stock: 50 },
  { name: 'Amoxicillin', dosage: '250mg', stock: 30 }
];

// seed function
async function seed() {
  try {
    await Product.deleteMany({});
    await Medicine.deleteMany({});
    await Product.insertMany(products);
    await Medicine.insertMany(medicines);
    console.log('✅ Database seeded successfully!');
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
    mongoose.connection.close();
  }
}

seed();
