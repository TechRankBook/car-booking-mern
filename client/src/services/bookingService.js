import api from './api';

// Create new booking
const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

// Get all bookings for user
const getBookings = async () => {
  const response = await api.get('/bookings');
  return response.data;
};

// Get single booking
const getBooking = async (id) => {
  const response = await api.get(`/bookings/${id}`);
  return response.data;
};

// Cancel booking
const cancelBooking = async (id) => {
  const response = await api.delete(`/bookings/${id}`);
  return response.data;
};

// Calculate fare estimate
const calculateFare = async (distance) => {
  const response = await api.post('/bookings/calculate-fare', { distance });
  return response.data;
};

const bookingService = {
  createBooking,
  getBookings,
  getBooking,
  cancelBooking,
  calculateFare
};

export default bookingService;