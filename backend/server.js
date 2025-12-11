// backend/server.js
// This is the main server file that starts our backend

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Create Express app
const app = express();

// Middleware - these help our server understand requests
app.use(cors()); // Allow frontend to talk to backend
app.use(express.json()); // Understand JSON data

// MongoDB Connection
// Replace 'your_mongodb_connection_string' with your actual MongoDB URI
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/habitshift';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('📦 Connected to MongoDB'))
  .catch(err => console.log('MongoDB connection error:', err));

// Import routes
const authRoutes = require('./routes/auth');
const habitRoutes = require('./routes/habits');
const entryRoutes = require('./routes/entries');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/entries', entryRoutes);

// Simple test route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to HabitShift API!' });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});