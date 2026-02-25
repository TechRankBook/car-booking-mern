const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getAllBookings,
  updateBookingStatus,
  getDashboardStats
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

// All routes require admin access
router.use(protect);
router.use(admin);

// @route   GET /api/admin/dashboard
// @desc    Get dashboard stats
// @access  Admin
router.get('/dashboard', getDashboardStats);

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Admin
router.get('/users', getAllUsers);

// @route   GET /api/admin/bookings
// @desc    Get all bookings
// @access  Admin
router.get('/bookings', getAllBookings);

// @route   PUT /api/admin/bookings/:id/status
// @desc    Update booking status
// @access  Admin
router.put('/bookings/:id/status', updateBookingStatus);

module.exports = router;
