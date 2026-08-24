const express = require('express');
const router = express.Router();
const Trainer = require('../models/Trainer');

// GET /api/v1/trainers (public)
router.get('/', async (req, res, next) => {
  try {
    const trainers = await Trainer.find();
    res.status(200).json(trainers);
  } catch (error) {
    next(error);
  }
});

// Seed route for testing
router.post('/seed', async (req, res, next) => {
  try {
    const trainers = [
      { name: 'John Doe', specialization: 'Yoga', available: true },
      { name: 'Jane Smith', specialization: 'Cardio', available: false },
      { name: 'Mike Tyson', specialization: 'Boxing', available: true },
      { name: 'Arnold S', specialization: 'Weightlifting', available: true }
    ];
    await Trainer.deleteMany({});
    await Trainer.insertMany(trainers);
    res.status(201).json({ message: 'Trainers seeded' });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
});

module.exports = router;
