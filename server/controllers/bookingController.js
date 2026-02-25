const Booking = require('../models/Booking');
const { calculateFare, getAllVehicleFares } = require('../utils/fare');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const {
      pickupLocation,
      dropLocation,
      vehicleType,
      distance,
      bookingDate,
      bookingTime
    } = req.body;

    // Validate required fields
    if (!pickupLocation || !dropLocation || !vehicleType || !distance || !bookingDate || !bookingTime) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Calculate fare
    const fare = calculateFare(distance, vehicleType);

    // Create booking
    const booking = await Booking.create({
      userId: req.user._id,
      pickupLocation: {
        address: pickupLocation.address,
        coordinates: pickupLocation.coordinates || { lat: null, lng: null }
      },
      dropLocation: {
        address: dropLocation.address,
        coordinates: dropLocation.coordinates || { lat: null, lng: null }
      },
      vehicleType,
      fare,
      distance,
      bookingDate,
      bookingTime
    });

    res.status(201).json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Create booking error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while creating booking'
    });
  }
};

// @desc    Get all bookings for logged in user
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error('Get bookings error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching bookings'
    });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
const getBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Get booking error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching booking'
    });
  }
};

// @desc    Cancel booking
// @route   DELETE /api/bookings/:id
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Only allow cancellation if status is pending or confirmed
    if (!['pending', 'confirmed'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel this booking'
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    console.error('Cancel booking error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while cancelling booking'
    });
  }
};

// @desc    Calculate fare estimate
// @route   POST /api/bookings/calculate-fare
// @access  Public
const calculateFareEstimate = (req, res) => {
  try {
    const { distance } = req.body;

    if (!distance || distance <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid distance'
      });
    }

    const fares = getAllVehicleFares(distance);

    res.json({
      success: true,
      data: fares
    });
  } catch (error) {
    console.error('Calculate fare error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while calculating fare'
    });
  }
};

module.exports = {
  createBooking,
  getBookings,
  getBooking,
  cancelBooking,
  calculateFareEstimate
};
