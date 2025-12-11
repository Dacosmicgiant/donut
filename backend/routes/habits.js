// backend/routes/habits.js
// These are all the actions we can do with habits - now with authentication

const express = require('express');
const router = express.Router();
const Habit = require('../models/Habit');
const auth = require('../middleware/auth');

// All routes are protected - user must be logged in
router.use(auth);

// GET all habits for logged-in user
router.get('/', async (req, res) => {
  const habits = await Habit.find({ 
    userId: req.userId,
    isActive: true 
  }).sort({ createdAt: -1 });
  res.json(habits);
});

// GET a single habit by ID
router.get('/:id', async (req, res) => {
  const habit = await Habit.findOne({
    _id: req.params.id,
    userId: req.userId
  });
  
  if (!habit) {
    return res.status(404).json({ message: 'Habit not found' });
  }
  
  res.json(habit);
});

// POST create a new habit
router.post('/', async (req, res) => {
  const newHabit = new Habit({
    userId: req.userId,
    name: req.body.name,
    description: req.body.description
  });
  
  const savedHabit = await newHabit.save();
  res.json(savedHabit);
});

// PUT update a habit
router.put('/:id', async (req, res) => {
  const updatedHabit = await Habit.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true }
  );
  
  if (!updatedHabit) {
    return res.status(404).json({ message: 'Habit not found' });
  }
  
  res.json(updatedHabit);
});

// DELETE a habit (archives it)
router.delete('/:id', async (req, res) => {
  const habit = await Habit.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { isActive: false },
    { new: true }
  );
  
  if (!habit) {
    return res.status(404).json({ message: 'Habit not found' });
  }
  
  res.json({ message: 'Habit archived', habit });
});

module.exports = router;