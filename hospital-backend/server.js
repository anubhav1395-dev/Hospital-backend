// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
require('dotenv').config();

// Create Express app
const app = express();
app.use(cors());
app.use(express.json());

// ========================
// MongoDB connection
// ========================
mongoose.connect(process.env.MONGO_URI, {
  dbName: 'hospitalDB',
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// ========================
// Models
// ========================

// User
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  verified: { type: Boolean, default: false },
  verificationToken: String,
  resetToken: String,
  resetTokenExpiry: Date
});
const User = mongoose.model('User', UserSchema);

// Product
const ProductSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  price: Number
});
const Product = mongoose.model('Product', ProductSchema);

// Medicine (updated schema with correct types)
const MedicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  dosage: { type: String }
});
const Medicine = mongoose.model('Medicine', MedicineSchema);

// Patient
const PatientSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  contact: String
});
const Patient = mongoose.model('Patient', PatientSchema);

// Appointment
const AppointmentSchema = new mongoose.Schema({
  patientName: String,
  doctorName: String,
  date: Date,
  timing: String,
  reason: String
});
const Appointment = mongoose.model('Appointment', AppointmentSchema);

// ========================
// Routes
// ========================

// --- Auth Routes ---
// Signup
app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');

    const user = new User({ name, email, password: hashedPassword, verificationToken });
    await user.save();

    // Send verification email
    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    });
    const url = `http://localhost:5000/api/verify/${verificationToken}`;
    await transporter.sendMail({
      to: email,
      subject: 'Verify your email',
      html: `Click <a href="${url}">here</a> to verify your account.`
    });

    res.status(201).json({ message: 'Signup successful. Check your email to verify.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Email verification
app.get('/api/verify/:token', async (req, res) => {
  try {
    const user = await User.findOne({ verificationToken: req.params.token });
    if (!user) return res.status(400).send('Invalid verification token');

    user.verified = true;
    user.verificationToken = undefined;
    await user.save();
    res.send('Email verified successfully! You can now log in.');
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    if (!user.verified) return res.status(403).json({ message: 'Verify your email first.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// --- Password reset ---
app.post('/api/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const resetToken = crypto.randomBytes(32).toString('hex');
    user.resetToken = resetToken;
    user.resetTokenExpiry = Date.now() + 3600000; // 1 hour
    await user.save();

    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    });
    const url = `http://localhost:3000/reset-password/${resetToken}`;
    await transporter.sendMail({
      to: email,
      subject: 'Reset Password',
      html: `Click <a href="${url}">here</a> to reset your password.`
    });

    res.json({ message: 'Password reset email sent.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.post('/api/reset-password/:token', async (req, res) => {
  try {
    const user = await User.findOne({ resetToken: req.params.token, resetTokenExpiry: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

    user.password = await bcrypt.hash(req.body.password, 10);
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();
    res.json({ message: 'Password reset successful!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// --- Products ---
app.get('/api/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.post('/api/products', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add product' });
  }
});
app.put('/api/products/:id', async (req, res) => {
  try {
    const { name, quantity, price } = req.body;
    const updatedPro = await Product.findByIdAndUpdate(
      req.params.id,
      { name, quantity, price: Number(price) },
      { new: true }
    );

    if (!updatedPro) return res.status(404).json({ message: 'Product not found' });

    res.json(updatedPro);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update Product' });
  }
});

// --- Medicines ---
app.get('/api/medicines', async (req, res) => {
  try {
    const meds = await Medicine.find();
    res.json(meds);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch medicines' });
  }
});

app.post('/api/medicines', async (req, res) => {
  try {
    const med = new Medicine(req.body);
    await med.save();
    res.status(201).json(med);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add medicine' });
  }
});

// Update a medicine
app.put('/api/medicines/:id', async (req, res) => {
  try {
    const { name, dosage, price, stock } = req.body;
    const updatedMed = await Medicine.findByIdAndUpdate(
      req.params.id,
      { name, dosage, price: Number(price), stock: Number(stock) },
      { new: true } // Return the updated document
    );

    if (!updatedMed) return res.status(404).json({ message: 'Medicine not found' });

    res.json(updatedMed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update medicine' });
  }
});

app.delete('/api/medicines/:id', async (req, res) => {
  try {
    const deletedMed = await Medicine.findByIdAndDelete(req.params.id);
    if (!deletedMed) return res.status(404).json({ message: 'Medicine not found' });
    res.json({ message: 'Medicine deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete medicine' });
  }
});

// --- Patients ---
app.get('/api/patients', async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
});

app.post('/api/patients', async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add patient' });
  }
});

app.delete('/api/patients/:id', async (req, res) => {
  try {
    const deleted = await Patient.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Patient not found' });
    res.json({ message: 'Patient deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


// --- Appointments ---
app.get('/api/appointments', async (req, res) => {
  const appointments = await Appointment.find();
  res.json(appointments);
});

app.post('/api/appointments', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add appointment' });
  }
});

// PUT route to reschedule an appointment
app.put('/api/appointments/:id/reschedule', async (req, res) => {
  try {
    const { date, timing } = req.body; // updated date & timing
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { date, timing },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Error rescheduling appointment' });
  }
});

// ========================
// Start server
// ========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
