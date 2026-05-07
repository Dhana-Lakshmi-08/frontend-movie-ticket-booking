import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ConfirmBooking.css';

// Function to generate unique booking ID
const generateUniqueBookingId = () => {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substr(2, 6);
  const uniqueId = `BK${timestamp}${randomPart}`.toUpperCase();
  return uniqueId;
};

const ConfirmBooking = () => {
  const navigate = useNavigate();

  // Sample default values
  const defaultBookingData = {
    booking_id: generateUniqueBookingId(),
    movie_name: 'The Quantum Paradox',
    theatre_name: 'PVR Cinemas - Phoenix Mall',
    show_date: '16 Apr 2026',
    show_time: '07:30 PM',
    language: 'Tamil',
    format: '2D',
    selected_seats: ['A1', 'A2', 'A3'],
    ticket_count: 3,
    ticket_price: 250,
    convenience_fee: 45,
    user_name: 'Rajesh Kumar',
    user_email: 'rajesh.kumar@email.com',
    user_phone: '+91 9876543210',
    state_name: 'India',
    seat_details: [
      { seat_number: 'A1', seat_type: 'Regular', price: 200 },
      { seat_number: 'A2', seat_type: 'Regular', price: 200 },
      { seat_number: 'A3', seat_type: 'Premium', price: 300 }
    ]
  };

  // Retrieve booking data from localStorage or use defaults
  const [bookingData, setBookingData] = useState(null);
  const [donationAmount, setDonationAmount] = useState(0);
  const [isConsented, setIsConsented] = useState(false);

  useEffect(() => {
    const storedData = localStorage.getItem('bookingData');
    if (storedData) {
      try {
        setBookingData(JSON.parse(storedData));
      } catch {
        setBookingData(defaultBookingData);
      }
    } else {
      setBookingData(defaultBookingData);
    }
  }, []);

  if (!bookingData) {
    return <div className="text-center py-5">Loading...</div>;
  }

  // Calculate pricing based on actual seat data
  const ticketsTotal = bookingData.seat_details ?
    bookingData.seat_details.reduce((sum, seat) => sum + seat.price, 0) :
    bookingData.ticket_count * bookingData.ticket_price;

  const orderTotal = ticketsTotal + bookingData.convenience_fee + donationAmount;

  const handleContinue = () => {
    if (!isConsented) {
      alert('Please provide your consent to proceed');
      return;
    }
    // Store donation amount and order total
    localStorage.setItem('donationAmount', donationAmount);
    localStorage.setItem('orderTotal', orderTotal);
    navigate('/payment');
  };

  const handleEditContact = () => {
    navigate('/contact');
  };

  const handleBack = () => {
    navigate(-1);
  };

  const addDonation = () => {
    setDonationAmount(donationAmount + 2);
  };

  return (
    <div className="confirm-booking-container">
      {/* Header */}
      <div className="confirm-booking-header">
        <button
          className="btn-back"
          onClick={handleBack}
          aria-label="Go back"
        >
          ←
        </button>
        <h1 className="header-title">Confirm booking</h1>
      </div>

      {/* Main Content */}
      <div className="confirm-booking-content">
        {/* Booking Details Card */}
        <div className="card booking-card">
          <div className="card-body">
            <div className="booking-details-wrapper">
              {/* Left Section */}
              <div className="booking-left">
                <div className="booking-item">
                  <label className="booking-label">Movie</label>
                  <p className="booking-value">{bookingData.movie_name}</p>
                </div>

                <div className="booking-item">
                  <label className="booking-label">Date & Time</label>
                  <p className="booking-value">
                    {bookingData.show_date} • {bookingData.show_time}
                  </p>
                </div>

                <div className="booking-item">
                  <label className="booking-label">Language & Format</label>
                  <p className="booking-value">
                    {bookingData.language} • {bookingData.format}
                  </p>
                </div>

                <div className="booking-item">
                  <label className="booking-label">Seats</label>
                  <div className="seats-display">
                    {bookingData.selected_seats.map((seat, index) => (
                      <span key={index} className="seat-badge">
                        {seat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="booking-item">
                  <label className="booking-label">Theatre</label>
                  <p className="booking-value">{bookingData.theatre_name}</p>
                </div>

                <div className="booking-item">
                  <label className="booking-label">Tickets</label>
                  <p className="booking-value">{bookingData.ticket_count}</p>
                </div>
              </div>

              {/* Right Section - M-Ticket Badge */}
              <div className="booking-right">
                <div className="m-ticket-badge">
                  <span>M-Ticket</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cancellation Notice */}
        <div className="cancellation-notice">
          <div className="notice-icon">ℹ️</div>
          <div className="notice-content">
            <h5>Cancellation Unavailable</h5>
            <p>This venue does not support booking cancellation.</p>
          </div>
        </div>

\
        {/* Price Breakdown Card */}
        <div className="card price-card">
          <div className="card-body">
            {bookingData.seat_details ? (
              // Show individual seat prices if seat details are available
              <>
                {bookingData.seat_details.map((seat, index) => (
                  <div key={index} className="price-item">
                    <span>{seat.seat_number} ({seat.seat_type})</span>
                    <span className="price-value">₹{seat.price}</span>
                  </div>
                ))}
              </>
            ) : (
              // Fallback to ticket count * price
              <div className="price-item">
                <span>{bookingData.ticket_count} Ticket(s) @ ₹{bookingData.ticket_price}</span>
                <span className="price-value">₹{ticketsTotal}</span>
              </div>
            )}

            <div className="price-item">
              <span>Convenience fees</span>
              <span className="price-value">₹{bookingData.convenience_fee}</span>
            </div>

            <div className="price-item">
              <span>Donation</span>
              <span className="price-value">₹{donationAmount.toFixed(2)}</span>
            </div>

            <button className="donation-link" onClick={addDonation}>
              Add ₹2.00
            </button>

            <hr className="price-divider" />

            <div className="price-item order-total">
              <span>Order total</span>
              <span className="price-value">₹{orderTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Contact Details Card */}
        <div className="card contact-card">
          <div className="card-body">
            <div className="contact-header">
              <h5 className="contact-title">For Sending Booking Details</h5>
              <button
                className="btn-edit"
                onClick={handleEditContact}
                aria-label="Edit contact details"
              >
                ✏️
                <span>Edit</span>
              </button>
            </div>

            <div className="contact-details">
              <div className="contact-item">
                <label>Phone Number</label>
                <p>{bookingData.user_phone}</p>
              </div>
              <div className="contact-divider">|</div>
              <div className="contact-item">
                <label>Email</label>
                <p>{bookingData.user_email}</p>
              </div>
            </div>

            <div className="contact-item mt-3">
              <label>State Name (for GST purposes)</label>
              <p>{bookingData.state_name}</p>
            </div>
          </div>
        </div>

        {/* Offers Card */}
        <div className="card offers-card">
          <div className="card-body">
            <button className="offers-button">
              Apply Offers →
            </button>
          </div>
        </div>

        {/* Consent Card */}
        <div className="card consent-card">
          <div className="card-body">
            <div className="consent-wrapper">
              <input
                type="checkbox"
                id="consent-checkbox"
                className="consent-checkbox"
                checked={isConsented}
                onChange={(e) => setIsConsented(e.target.checked)}
              />
              <label htmlFor="consent-checkbox" className="consent-label">
                By proceeding, I express my consent to complete this transaction.
              </label>
            </div>
          </div>
        </div>

        {/* Spacer for sticky footer */}
        <div style={{ height: '100px' }}></div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky-footer">
        <div className="footer-left">
          <span className="footer-label">Total</span>
          <span className="footer-total">₹{orderTotal.toFixed(2)}</span>
        </div>
        <button
          className="btn-continue"
          onClick={handleContinue}
          disabled={!isConsented}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default ConfirmBooking;
