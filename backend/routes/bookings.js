const express = require('express');
const router = express.Router();
const ClassBooking = require('../models/ClassBooking');
const authGuard = require('../middlewares/authGuard');

router.use(authGuard);

// POST /api/v1/bookings
router.post('/', async (req, res, next) => {
  try {
    const { trainerId, className, date, timeSlot } = req.body;
    const memberId = req.member.id;

    const booking = new ClassBooking({
      memberId,
      trainerId,
      className,
      date,
      timeSlot,
      status: 'booked'
    });

    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    next(error);
  }
});

// GET /api/v1/bookings/my
router.get('/my', async (req, res, next) => {
  try {
    const memberId = req.member.id;
    const bookings = await ClassBooking.find({ memberId })
      .populate('memberId', 'name email')
      .populate('trainerId', 'name specialization');
    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/v1/bookings/:id/status
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['booked', 'attended', 'cancelled'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const booking = await ClassBooking.findOneAndUpdate(
      { _id: id, memberId: req.member.id },
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.status(200).json(booking);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    next(error);
  }
});

module.exports = router;
