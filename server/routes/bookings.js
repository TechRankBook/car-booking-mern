const express = require('express');
const router = express.Router();
const {
  createBooking,
  getBookings,
  getBooking,
  cancelBooking,
  calculateFareEstimate
} = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

// @route   POST /api/bookings/calculate-fare
// @desc    Calculate fare estimate
// @access  Public
router.post('/calculate-fare', calculateFareEstimate);

// @route   POST /api/bookings
// @desc    Create new booking
// @access  Private
router.post('/', protect, createBooking);

// @route   GET /api/bookings
// @desc    Get all bookings for logged in user
// @access  Private
router.get('/', protect, getBookings);

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access  Private
router.get('/:id', protect, getBooking);

// @route   DELETE /api/bookings/:id
// @desc    Cancel booking
// @access  Private
router.delete('/:id', protect, cancelBooking);

module.exports = router;
