import api from './api';

// Get dashboard stats
const getDashboardStats = async () => {
  const response = await api.get('/admin/dashboard');
  return response.data;
};

// Get all users
const getAllUsers = async () => {
  const response = await api.get('/admin/users');
  return response.data;
};

// Get all bookings
const getAllBookings = async (status) => {
  const url = status ? `/admin/bookings?status=${status}` : '/admin/bookings';
  const response = await api.get(url);
  return response.data;
};

// Update booking status
const updateBookingStatus = async (id, status) => {
  const response = await api.put(`/admin/bookings/${id}/status`, { status });
  return response.data;
};

const adminService = {
  getDashboardStats,
  getAllUsers,
  getAllBookings,
  updateBookingStatus
};

export default adminService;