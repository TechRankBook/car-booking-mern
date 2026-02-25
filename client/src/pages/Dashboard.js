import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import bookingService from '../services/bookingService';
import Loading from '../components/common/Loading';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [recentBookings, setRecentBookings] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    cancelled: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await bookingService.getBookings();
      if (response.success) {
        const bookings = response.data;
        setRecentBookings(bookings.slice(0, 5));
        
        // Calculate stats
        setStats({
          total: bookings.length,
          pending: bookings.filter(b => b.status === 'pending').length,
          completed: bookings.filter(b => b.status === 'completed').length,
          cancelled: bookings.filter(b => b.status === 'cancelled').length
        });
      }
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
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
    return <Loading message="Loading dashboard..." />;
  }

  return (
    <div className="page dashboard-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Welcome, {user?.name}!</h1>
          <p className="page-subtitle">Here's your booking overview</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Quick Actions */}
        <div className="quick-actions">
          <Link to="/book-ride" className="action-card book-ride">
            <span className="action-icon">🚕</span>
            <span className="action-text">Book a Ride</span>
          </Link>
          <Link to="/bookings" className="action-card view-bookings">
            <span className="action-icon">📋</span>
            <span className="action-text">View All Bookings</span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Bookings</div>
          </div>
          <div className="stat-card stat-pending">
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card stat-completed">
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card stat-cancelled">
            <div className="stat-value">{stats.cancelled}</div>
            <div className="stat-label">Cancelled</div>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="recent-bookings">
          <div className="section-header">
            <h2>Recent Bookings</h2>
            {recentBookings.length > 0 && (
              <Link to="/bookings" className="view-all-link">View All</Link>
            )}
          </div>

          {recentBookings.length === 0 ? (
            <div className="empty-state">
              <p>You haven't made any bookings yet.</p>
              <Link to="/book-ride" className="btn btn-primary">
                Book Your First Ride
              </Link>
            </div>
          ) : (
            <div className="bookings-list">
              {recentBookings.map((booking) => (
                <div key={booking._id} className="booking-item">
                  <div className="booking-route">
                    <div className="route-point">
                      <span className="route-label">From:</span>
                      <span className="route-address">{booking.pickupLocation.address}</span>
                    </div>
                    <div className="route-point">
                      <span className="route-label">To:</span>
                      <span className="route-address">{booking.dropLocation.address}</span>
                    </div>
                  </div>
                  <div className="booking-details">
                    <div className="booking-info">
                      <span className="booking-date">{formatDate(booking.bookingDate)}</span>
                      <span className="booking-vehicle">{booking.vehicleType}</span>
                    </div>
                    <div className="booking-meta">
                      {getStatusBadge(booking.status)}
                      <span className="booking-fare">₹{booking.fare}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;