// backend/models/Entry.js
// This tracks what the user did - either the bad habit itself or something instead

const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema({
  // Which user does this entry belong to?
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Which bad habit this entry is related to
  habitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Habit',
    required: true
  },
  
  // Did they do the bad habit or something else?
  entryType: {
    type: String,
    enum: ['did_habit', 'did_alternative'], // Either did the bad habit or did alternative
    required: true
  },
  
  // What did the user do? (if they did alternative, what was it?)
  activity: {
    type: String,
    default: ''
  },
  
  // Did the user classify this as good or bad? (only for alternatives)
  classification: {
    type: String,
    enum: ['good', 'bad', 'neutral', ''],
    default: ''
  },
  
  // Optional notes about the experience
  notes: {
    type: String,
    default: ''
  },
  
  // When was this entry made?
  date: {
    type: Date,
    default: Date.now
  },
  
  // What time of day did this happen?
  timeOfDay: {
    type: String,
    default: ''
  }
});

module.exports = mongoose.model('Entry', entrySchema);