import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Book Your Ride <span className="highlight">Instantly</span>
            </h1>
            <p className="hero-subtitle">
              Simple, fast, and reliable cab booking at your fingertips.
              No external APIs, just straightforward booking.
            </p>
            <div className="hero-actions">
              {isAuthenticated ? (
                <Link to="/book-ride" className="btn btn-primary btn-lg">
                  Book a Ride Now
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-lg">
                    Get Started
                  </Link>
                  <Link to="/login" className="btn btn-outline btn-lg">
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-illustration">🚕</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Quick Booking</h3>
              <p>Book your ride in just a few clicks. Simple and straightforward process.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Transparent Pricing</h3>
              <p>Know your fare before you book. No hidden charges or surprises.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚗</div>
              <h3>Multiple Options</h3>
              <p>Choose from Sedan, SUV, or Hatchback based on your needs.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Easy Management</h3>
              <p>View and manage all your bookings from your personal dashboard.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            <div className="step-item">
              <div className="step-number">1</div>
              <h3>Create Account</h3>
              <p>Sign up with your email and phone number</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-item">
              <div className="step-number">2</div>
              <h3>Enter Details</h3>
              <p>Provide pickup, drop location and distance</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-item">
              <div className="step-number">3</div>
              <h3>Choose Vehicle</h3>
              <p>Select from available vehicle options</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-item">
              <div className="step-number">4</div>
              <h3>Confirm & Go</h3>
              <p>Confirm your booking and you're all set</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="cta">
          <div className="container">
            <h2>Ready to Get Started?</h2>
            <p>Join us today and experience hassle-free cab booking</p>
            <Link to="/register" className="btn btn-primary btn-lg">
              Create Free Account
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;