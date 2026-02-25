import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import adminService from '../services/adminService';
import Loading from '../components/common/Loading';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await adminService.getDashboardStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (err) {
      setError('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    return <span className={`badge badge-${status}`}>{status}</span>;
  };

  if (loading) {
    return <Loading message="Loading admin dashboard..." />;
  }

  return (
    <div className="page admin-dashboard-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">Overview of your cab booking system</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Stats Cards */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <div className="stat-value">{stats?.totalUsers || 0}</div>
              <div className="stat-label">Total Users</div>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-content">
              <div className="stat-value">{stats?.totalBookings || 0}</div>
              <div className="stat-label">Total Bookings</div>
            </div>
          </div>
          <div className="admin-stat-card pending">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <div className="stat-value">{stats?.pendingBookings || 0}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>
          <div className="admin-stat-card completed">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-value">{stats?.completedBookings || 0}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
          <div className="admin-stat-card revenue">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <div className="stat-value">₹{stats?.totalRevenue || 0}</div>
              <div className="stat-label">Total Revenue</div>
            </div>
          </div>
          <div className="admin-stat-card cancelled">
            <div className="stat-icon">❌</div>
            <div className="stat-content">
              <div className="stat-value">{stats?.cancelledBookings || 0}</div>
              <div className="stat-label">Cancelled</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="admin-actions">
          <Link to="/admin/bookings" className="admin-action-card">
            <span className="action-icon">📋</span>
            <span className="action-text">Manage Bookings</span>
          </Link>
          <Link to="/admin/users" className="admin-action-card">
            <span className="action-icon">👥</span>
            <span className="action-text">View Users</span>
          </Link>
        </div>

        {/* Recent Bookings */}
        <div className="recent-section">
          <div className="section-header">
            <h2>Recent Bookings</h2>
            <Link to="/admin/bookings" className="view-all-link">View All</Link>
          </div>

          {stats?.recentBookings?.length === 0 ? (
            <div className="empty-state">
              <p>No recent bookings</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Route</th>
                    <th>Vehicle</th>
                    <th>Fare</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {stats?.recentBookings?.map((booking) => (
                    <tr key={booking._id}>
                      <td>{booking.userId?.name || 'N/A'}</td>
                      <td>
                        <div className="route-cell">
                          <span>{booking.pickupLocation?.address?.slice(0, 15)}...</span>
                          <span>→</span>
                          <span>{booking.dropLocation?.address?.slice(0, 15)}...</span>
                        </div>
                      </td>
                      <td className="capitalize">{booking.vehicleType}</td>
                      <td>₹{booking.fare}</td>
                      <td>{getStatusBadge(booking.status)}</td>
                      <td>{formatDate(booking.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;