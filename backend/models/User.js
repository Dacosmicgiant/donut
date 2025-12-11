// backend/models/User.js
// User model for authentication

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // User's name
  name: {
    type: String,
    required: true,
    trim: true
  },
  
  // User's email (unique identifier)
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  
  // User's password (will be hashed)
  password: {
    type: String,
    required: true
  },
  
  // When the user signed up
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);