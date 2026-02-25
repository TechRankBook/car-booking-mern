import React, { useState, useEffect } from 'react';
import adminService from '../services/adminService';
import Loading from '../components/common/Loading';
import './AdminBookings.css';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchBookings();
  }, [filter]);

  const fetchBookings = async () => {
    try {
      const response = await adminService.getAllBookings(filter);
      if (response.success) {
        setBookings(response.data);
      }
    } catch (err) {
      setError('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      const response = await adminService.updateBookingStatus(bookingId, newStatus);
      if (response.success) {
        setSuccessMessage('Booking status updated successfully');
        fetchBookings();
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (err) {
      setError(err.message || 'Failed to update status');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    return <span className={`badge badge-${status}`}>{status}</span>;
  };

  if (loading) {
    return <Loading message="Loading bookings..." />;
  }

  return (
    <div className="page admin-bookings-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Manage Bookings</h1>
          <p className="page-subtitle">View and manage all booking requests</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {successMessage && <div className="alert alert-success">{successMessage}</div>}

        {/* Filter */}
        <div className="filter-section">
          <label className="form-label">Filter by Status:</label>
          <select
            className="form-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ maxWidth: '200px' }}
          >
            <option value="">All Bookings</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Bookings Table */}
        {bookings.length === 0 ? (
          <div className="empty-state">
            <p>No bookings found</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>User</th>
                  <th>Route</th>
                  <th>Vehicle</th>
                  <th>Date & Time</th>
                  <th>Fare</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td className="booking-id">
                      #{booking._id.slice(-6).toUpperCase()}
                    </td>
                    <td>
                      <div className="user-cell">
                        <span className="user-name">{booking.userId?.name || 'N/A'}</span>
                        <span className="user-email">{booking.userId?.email || ''}</span>
                      </div>
                    </td>
                    <td>
                      <div className="route-cell">
                        <div className="route-item">
                          <span className="route-label">From:</span>
                          <span>{booking.pickupLocation?.address}</span>
                        </div>
                        <div className="route-item">
                          <span className="route-label">To:</span>
                          <span>{booking.dropLocation?.address}</span>
                        </div>
                      </div>
                    </td>
                    <td className="capitalize">{booking.vehicleType}</td>
                    <td>
                      <div className="datetime-cell">
                        <span>{formatDate(booking.bookingDate)}</span>
                        <span>{booking.bookingTime}</span>
                      </div>
                    </td>
                    <td className="fare-cell">₹{booking.fare}</td>
                    <td>{getStatusBadge(booking.status)}</td>
                    <td>
                      <select
                        className="status-select"
                        value={booking.status}
                        onChange={(e) => handleStatusChange(booking._id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookings;