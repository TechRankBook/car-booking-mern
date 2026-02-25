import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import bookingService from '../services/bookingService';
import Loading from '../components/common/Loading';
import './BookingHistory.css';

const BookingHistory = () => {
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Check for success message from navigation
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
      // Clear the state
      window.history.replaceState({}, document.title);
    }
    fetchBookings();
  }, [location]);

  const fetchBookings = async () => {
    try {
      const response = await bookingService.getBookings();
      if (response.success) {
        setBookings(response.data);
      }
    } catch (err) {
      setError('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      const response = await bookingService.cancelBooking(bookingId);
      if (response.success) {
        setSuccessMessage('Booking cancelled successfully');
        fetchBookings(); // Refresh the list
      }
    } catch (err) {
      setError(err.message || 'Failed to cancel booking');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };

  const getStatusBadge = (status) => {
    return <span className={`badge badge-${status}`}>{status}</span>;
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  if (loading) {
    return <Loading message="Loading bookings..." />;
  }

  return (
    <div className="page booking-history-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">My Bookings</h1>
          <p className="page-subtitle">View and manage your ride bookings</p>
        </div>

        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
            <button 
              className="alert-close" 
              onClick={() => setSuccessMessage('')}
            >
              ×
            </button>
          </div>
        )}

        {error && <div className="alert alert-error">{error}</div>}

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((status) => (
            <button
              key={status}
              className={`filter-tab ${filter === status ? 'active' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status !== 'all' && (
                <span className="count">
                  {bookings.filter(b => b.status === status).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No bookings found</h3>
            <p>
              {filter === 'all' 
                ? "You haven't made any bookings yet." 
                : `No ${filter} bookings.`}
            </p>
          </div>
        ) : (
          <div className="bookings-grid">
            {filteredBookings.map((booking) => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header">
                  <div className="booking-id">
                    Booking #{booking._id.slice(-6).toUpperCase()}
                  </div>
                  {getStatusBadge(booking.status)}
                </div>

                <div className="booking-route">
                  <div className="route-point pickup">
                    <div className="route-marker"></div>
                    <div className="route-info">
                      <span className="route-label">Pickup</span>
                      <span className="route-address">{booking.pickupLocation.address}</span>
                    </div>
                  </div>
                  <div className="route-line"></div>
                  <div className="route-point drop">
                    <div className="route-marker"></div>
                    <div className="route-info">
                      <span className="route-label">Drop</span>
                      <span className="route-address">{booking.dropLocation.address}</span>
                    </div>
                  </div>
                </div>

                <div className="booking-details">
                  <div className="detail-item">
                    <span className="detail-icon">📅</span>
                    <span className="detail-text">{formatDate(booking.bookingDate)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🕐</span>
                    <span className="detail-text">{formatTime(booking.bookingTime)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🚗</span>
                    <span className="detail-text capitalize">{booking.vehicleType}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <span className="detail-text">{booking.distance} km</span>
                  </div>
                </div>

                <div className="booking-footer">
                  <div className="booking-fare">
                    <span className="fare-label">Total Fare</span>
                    <span className="fare-amount">₹{booking.fare}</span>
                  </div>
                  {['pending', 'confirmed'].includes(booking.status) && (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleCancelBooking(booking._id)}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingHistory;