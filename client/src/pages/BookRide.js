import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import bookingService from '../services/bookingService';
import './BookRide.css';

const BookRide = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fareEstimates, setFareEstimates] = useState([]);
  
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropLocation: '',
    distance: '',
    vehicleType: '',
    bookingDate: '',
    bookingTime: ''
  });

  const vehicleInfo = {
    sedan: { icon: '🚗', desc: 'Comfortable for 4 passengers' },
    suv: { icon: '🚙', desc: 'Spacious for 6 passengers' },
    hatchback: { icon: '🚘', desc: 'Economical for 2-3 passengers' }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleGetEstimate = async (e) => {
    e.preventDefault();
    
    if (!formData.pickupLocation || !formData.dropLocation || !formData.distance) {
      setError('Please fill in all location details');
      return;
    }

    setLoading(true);
    try {
      const response = await bookingService.calculateFare(parseFloat(formData.distance));
      if (response.success) {
        setFareEstimates(response.data);
        setStep(2);
      }
    } catch (err) {
      setError('Failed to calculate fare. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectVehicle = (vehicleType) => {
    setFormData({ ...formData, vehicleType });
    setStep(3);
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    
    if (!formData.bookingDate || !formData.bookingTime) {
      setError('Please select date and time');
      return;
    }

    setLoading(true);
    try {
      const selectedFare = fareEstimates.find(f => f.vehicleType === formData.vehicleType);
      
      const bookingData = {
        pickupLocation: { address: formData.pickupLocation },
        dropLocation: { address: formData.dropLocation },
        vehicleType: formData.vehicleType,
        distance: parseFloat(formData.distance),
        bookingDate: formData.bookingDate,
        bookingTime: formData.bookingTime
      };

      const response = await bookingService.createBooking(bookingData);
      if (response.success) {
        navigate('/bookings', { 
          state: { message: 'Booking created successfully!' }
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    setStep(step - 1);
    setError('');
  };

  return (
    <div className="page book-ride-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Book a Ride</h1>
          <p className="page-subtitle">Fill in the details to book your cab</p>
        </div>

        {/* Progress Steps */}
        <div className="progress-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <span className="step-number">1</span>
            <span className="step-label">Location</span>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">Vehicle</span>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <span className="step-number">3</span>
            <span className="step-label">Confirm</span>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Step 1: Location Details */}
        {step === 1 && (
          <div className="booking-card">
            <h2>Enter Location Details</h2>
            <form onSubmit={handleGetEstimate}>
              <div className="form-group">
                <label className="form-label">Pickup Location</label>
                <input
                  type="text"
                  name="pickupLocation"
                  className="form-input"
                  placeholder="Enter pickup address"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Drop Location</label>
                <input
                  type="text"
                  name="dropLocation"
                  className="form-input"
                  placeholder="Enter drop address"
                  value={formData.dropLocation}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Estimated Distance (km)</label>
                <input
                  type="number"
                  name="distance"
                  className="form-input"
                  placeholder="Enter distance in kilometers"
                  value={formData.distance}
                  onChange={handleChange}
                  min="1"
                  step="0.1"
                  required
                />
                <small className="form-hint">Enter the approximate distance for fare calculation</small>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading}
              >
                {loading ? 'Calculating...' : 'Get Fare Estimate'}
              </button>
            </form>
          </div>
        )}

        {/* Step 2: Select Vehicle */}
        {step === 2 && (
          <div className="booking-card">
            <h2>Select Vehicle Type</h2>
            <div className="fare-estimates">
              {fareEstimates.map((estimate) => (
                <div
                  key={estimate.vehicleType}
                  className="vehicle-option"
                  onClick={() => selectVehicle(estimate.vehicleType)}
                >
                  <div className="vehicle-icon">
                    {vehicleInfo[estimate.vehicleType].icon}
                  </div>
                  <div className="vehicle-details">
                    <h3 className="vehicle-name">{estimate.vehicleType}</h3>
                    <p className="vehicle-desc">{vehicleInfo[estimate.vehicleType].desc}</p>
                    <div className="fare-breakdown">
                      <span>Base: ₹{estimate.breakdown.baseFare}</span>
                      <span>+ ₹{estimate.breakdown.perKmRate}/km × {estimate.breakdown.distance}km</span>
                    </div>
                  </div>
                  <div className="vehicle-fare">
                    ₹{estimate.fare}
                  </div>
                </div>
              ))}
            </div>
            <button onClick={goBack} className="btn btn-outline btn-full mt-2">
              Back
            </button>
          </div>
        )}

        {/* Step 3: Confirm Booking */}
        {step === 3 && (
          <div className="booking-card">
            <h2>Confirm Your Booking</h2>
            
            <div className="booking-summary">
              <div className="summary-row">
                <span className="summary-label">From:</span>
                <span className="summary-value">{formData.pickupLocation}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">To:</span>
                <span className="summary-value">{formData.dropLocation}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Distance:</span>
                <span className="summary-value">{formData.distance} km</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Vehicle:</span>
                <span className="summary-value capitalize">{formData.vehicleType}</span>
              </div>
              <div className="summary-row highlight">
                <span className="summary-label">Estimated Fare:</span>
                <span className="summary-value">
                  ₹{fareEstimates.find(f => f.vehicleType === formData.vehicleType)?.fare}
                </span>
              </div>
            </div>

            <form onSubmit={handleConfirmBooking}>
              <div className="form-group">
                <label className="form-label">Booking Date</label>
                <input
                  type="date"
                  name="bookingDate"
                  className="form-input"
                  value={formData.bookingDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Booking Time</label>
                <input
                  type="time"
                  name="bookingTime"
                  className="form-input"
                  value={formData.bookingTime}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading}
              >
                {loading ? 'Creating Booking...' : 'Confirm Booking'}
              </button>

              <button type="button" onClick={goBack} className="btn btn-outline btn-full mt-2">
                Back
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookRide;