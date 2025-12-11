// backend/routes/entries.js
// These handle all the daily activity logs - now with authentication

const express = require('express');
const router = express.Router();
const Entry = require('../models/Entry');
const auth = require('../middleware/auth');

// All routes are protected
router.use(auth);

// GET all entries for logged-in user with pagination
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  
  const totalEntries = await Entry.countDocuments({ userId: req.userId });
  const entries = await Entry.find({ userId: req.userId })
    .populate('habitId')
    .sort({ date: -1 })
    .skip(skip)
    .limit(limit);
  
  res.json({
    entries,
    currentPage: page,
    totalPages: Math.ceil(totalEntries / limit),
    totalEntries,
    hasMore: skip + entries.length < totalEntries
  });
});

// GET entries for a specific habit
router.get('/habit/:habitId', async (req, res) => {
  const entries = await Entry.find({ 
    habitId: req.params.habitId,
    userId: req.userId 
  }).sort({ date: -1 });
  res.json(entries);
});

// GET entries by classification
router.get('/classification/:type', async (req, res) => {
  const entries = await Entry.find({ 
    classification: req.params.type,
    userId: req.userId
  })
    .populate('habitId')
    .sort({ date: -1 });
  res.json(entries);
});

// POST create a new entry
router.post('/', async (req, res) => {
  const newEntry = new Entry({
    userId: req.userId,
    habitId: req.body.habitId,
    entryType: req.body.entryType,
    activity: req.body.activity,
    classification: req.body.classification,
    notes: req.body.notes,
    timeOfDay: req.body.timeOfDay
  });
  
  const savedEntry = await newEntry.save();
  
  // Update habit streak based on entry type
  const Habit = require('../models/Habit');
  const habit = await Habit.findById(req.body.habitId);
  
  if (habit) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Get the most recent entry before this one for this habit
    const previousEntry = await Entry.findOne({
      habitId: req.body.habitId,
      userId: req.userId,
      _id: { $ne: savedEntry._id }
    }).sort({ date: -1 });
    
    if (req.body.entryType === 'did_alternative') {
      // Success - increase streak
      const entryDate = new Date(savedEntry.date);
      entryDate.setHours(0, 0, 0, 0);
      
      if (previousEntry) {
        const previousDate = new Date(previousEntry.date);
        previousDate.setHours(0, 0, 0, 0);
        
        const daysDiff = Math.floor((entryDate - previousDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 0) {
          // Same day, keep streak as is
        } else {
          // Different day (whether consecutive or not), increase streak
          habit.streakDays += 1;
        }
      } else {
        // First entry for this habit
        habit.streakDays = 1;
      }
    } else if (req.body.entryType === 'did_habit') {
      // Slipped - reset streak to 0
      habit.streakDays = 0;
    }
    
    await habit.save();
  }
  
  // Populate the habit info before sending back
  const populatedEntry = await Entry.findById(savedEntry._id)
    .populate('habitId');
  
  res.json(populatedEntry);
});

// PUT update an entry
router.put('/:id', async (req, res) => {
  const updatedEntry = await Entry.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true }
  ).populate('habitId');
  
  if (!updatedEntry) {
    return res.status(404).json({ message: 'Entry not found' });
  }
  
  res.json(updatedEntry);
});

// DELETE an entry
router.delete('/:id', async (req, res) => {
  const entry = await Entry.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId
  });
  
  if (!entry) {
    return res.status(404).json({ message: 'Entry not found' });
  }
  
  res.json({ message: 'Entry deleted' });
});

module.exports = router;