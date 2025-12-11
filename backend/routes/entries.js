// backend/routes/entries.js
const express = require('express');
const router = express.Router();
const Entry = require('../models/Entry');
const auth = require('../middleware/auth');

router.use(auth);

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

router.get('/habit/:habitId', async (req, res) => {
  const entries = await Entry.find({ 
    habitId: req.params.habitId,
    userId: req.userId 
  }).sort({ date: -1 });
  res.json(entries);
});

router.get('/classification/:type', async (req, res) => {
  const entries = await Entry.find({ 
    classification: req.params.type,
    userId: req.userId
  })
    .populate('habitId')
    .sort({ date: -1 });
  res.json(entries);
});

router.post('/', async (req, res) => {
  // Create entry with current timestamp but preserve the time user selected
  const entryDate = new Date();
  
  // If time is provided in HH:MM format, set it on the date
  if (req.body.timeOfDay && req.body.timeOfDay.includes(':')) {
    const [hours, minutes] = req.body.timeOfDay.split(':');
    entryDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  }
  
  const newEntry = new Entry({
    userId: req.userId,
    habitId: req.body.habitId,
    entryType: req.body.entryType,
    activity: req.body.activity,
    classification: req.body.classification,
    notes: req.body.notes,
    timeOfDay: req.body.timeOfDay,
    date: entryDate
  });
  
  const savedEntry = await newEntry.save();
  
  // Update habit streak
  const Habit = require('../models/Habit');
  const habit = await Habit.findById(req.body.habitId);
  
  if (habit) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const previousEntry = await Entry.findOne({
      habitId: req.body.habitId,
      userId: req.userId,
      _id: { $ne: savedEntry._id }
    }).sort({ date: -1 });
    
    if (req.body.entryType === 'did_alternative') {
      const entryDateOnly = new Date(savedEntry.date);
      entryDateOnly.setHours(0, 0, 0, 0);
      
      if (previousEntry) {
        const previousDate = new Date(previousEntry.date);
        previousDate.setHours(0, 0, 0, 0);
        
        const daysDiff = Math.floor((entryDateOnly - previousDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 0) {
          // Same day, keep streak
        } else {
          habit.streakDays += 1;
        }
      } else {
        habit.streakDays = 1;
      }
    } else if (req.body.entryType === 'did_habit') {
      habit.streakDays = 0;
    }
    
    await habit.save();
  }
  
  const populatedEntry = await Entry.findById(savedEntry._id)
    .populate('habitId');
  
  res.json(populatedEntry);
});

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