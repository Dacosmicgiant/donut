// backend/models/Habit.js
// This defines what a "bad habit to avoid" looks like in our database

const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
  // Which user does this habit belong to?
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // The bad habit the user wants to avoid
  name: {
    type: String,
    required: true
  },
  
  // Optional description
  description: {
    type: String,
    default: ''
  },
  
  // How many days the user has avoided this habit
  streakDays: {
    type: Number,
    default: 0
  },
  
  // When the user started tracking this habit
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  // Is this habit still active or archived?
  isActive: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Habit', habitSchema);