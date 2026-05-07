import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Success.css';

// Function to generate unique booking ID
const generateUniqueBookingId = () => {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substr(2, 6);
  const uniqueId = `BK${timestamp}${randomPart}`.toUpperCase();
  return uniqueId;
};

const Success = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Demo booking data
  const defaultBookingData = {
    booking_id: generateUniqueBookingId(),
    movie_name: 'The Quantum Paradox',
    theatre_name: 'PVR Cinemas - Phoenix Mall',
    show_date: '16 Apr 2026',
    show_time: '07:30 PM',
    selected_seats: ['A1', 'A2', 'A3'],
    ticket_count: 3,
    total_price: 645,
    user_name: 'Rajesh Kumar',
    user_email: 'rajesh.kumar@email.com',
    user_phone: '+91 9876543210',
    payment_method: 'UPI',
    transaction_id: 'TXN' + Math.floor(100000 + Math.random() * 900000),
    booking_date: new Date().toLocaleDateString(),
    booking_time: new Date().toLocaleTimeString()
  };

  const [bookingData, setBookingData] = useState(null);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    // Get data from localStorage or use defaults
    const storedBookingData = localStorage.getItem('bookingData');
    const storedPaymentResponse = localStorage.getItem('paymentResponse');

    if (storedBookingData) {
      try {
        const bookingData = JSON.parse(storedBookingData);
        const paymentResponse = storedPaymentResponse ? JSON.parse(storedPaymentResponse) : {};

        if (!bookingData.booking_id) {
          bookingData.booking_id = generateUniqueBookingId();
        }

        // Merge booking data with payment response and fill missing defaults
        const completeData = {
          ...defaultBookingData,
          ...bookingData,
          payment_method: paymentResponse.payment_method || bookingData.payment_method || defaultBookingData.payment_method,
          transaction_id: paymentResponse.transaction_id || bookingData.transaction_id || defaultBookingData.transaction_id,
          booking_id: bookingData.booking_id || defaultBookingData.booking_id,
          selected_seats: bookingData.selected_seats || defaultBookingData.selected_seats,
          ticket_count: bookingData.ticket_count || defaultBookingData.ticket_count,
          total_price: bookingData.total_price || defaultBookingData.total_price,
          user_name: bookingData.user_name || defaultBookingData.user_name,
          user_email: bookingData.user_email || defaultBookingData.user_email,
          user_phone: bookingData.user_phone || defaultBookingData.user_phone,
          show_id: bookingData.show_id, // Ensure show_id is included
          seat_details: bookingData.seat_details, // Ensure seat_details is included
          booking_date: new Date().toLocaleDateString(),
          booking_time: new Date().toLocaleTimeString()
        };

        localStorage.setItem('bookingData', JSON.stringify(completeData));
        setBookingData(completeData);

        // Save final booking to Django and book the seats
        saveFinalBooking(completeData);
        bookSeats(completeData);
      } catch {
        setBookingData(defaultBookingData);
      }
    } else {
      setBookingData(defaultBookingData);
    }

    // Hide confetti after 3 seconds
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const saveFinalBooking = async (data) => {
    try {
      const userId = localStorage.getItem('userId') || localStorage.getItem('user_id') || 1;
      const token = localStorage.getItem('token');
      const paymentResponse = localStorage.getItem('paymentResponse') 
        ? JSON.parse(localStorage.getItem('paymentResponse')) 
        : {};

      const payload = {
        user: parseInt(userId),
        booking_id: data.booking_id,
        transaction_id: paymentResponse.transaction_id || data.transaction_id || `TXN${Math.floor(100000 + Math.random() * 900000)}`,
        movie_name: data.movie_name,
        theatre_name: data.theatre_name,
        show_date: data.show_date || new Date().toISOString().split('T')[0],
        show_time: data.show_time || '00:00:00',
        selected_seats: Array.isArray(data.selected_seats) ? data.selected_seats.join(',') : data.selected_seats,
        ticket_count: data.ticket_count || 1,
        ticket_price: parseFloat(data.ticket_price) || 0,
        convenience_fee: parseFloat(data.convenience_fee) || 0,
        total_price: parseFloat(data.total_price) || 0,
        user_name: data.user_name,
        user_email: data.user_email,
        user_phone: data.user_phone,
        payment_method: paymentResponse.payment_method || data.payment_method || 'UPI',
        payment_status: paymentResponse.payment_status || 'Success',
        show_id: data.show_id
      };

      const headers = {
        'Content-Type': 'application/json',
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      console.log('Saving final booking:', JSON.stringify(payload, null, 2));

      const response = await fetch('http://127.0.0.1:8000/api/final-booking/', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(payload)
      });

      const responseData = await response.json().catch(() => ({ error: 'Failed to parse response' }));
      console.log(`Save booking response (${response.status}):`, JSON.stringify(responseData, null, 2));

      if (!response.ok) {
        console.error('Save booking failed:', responseData);
      } else {
        console.log('✅ Final booking saved:', responseData);
      }
    } catch (error) {
      console.error('❌ Error saving final booking:', error);
    }
  };

  const bookSeats = async (data) => {
    try {
      const userId = localStorage.getItem('userId') || localStorage.getItem('user_id') || 1;
      const selectedSeatIds = data.seat_details ? data.seat_details.map(s => s.id) : [];
      const selectedSeatNumbers = data.seat_details ? data.seat_details.map(s => s.seat_number) : [];
      const token = localStorage.getItem('token');

      console.log('=== BOOKING SEATS DEBUG ===');
      console.log('Full booking data:', JSON.stringify(data, null, 2));
      console.log('User ID:', userId);
      console.log('Selected seat details:', JSON.stringify(data.seat_details, null, 2));
      console.log('Selected seat IDs extracted:', selectedSeatIds);
      console.log('Selected seat numbers extracted:', selectedSeatNumbers);
      console.log('Show ID:', data.show_id);
      console.log('Booking ID:', data.booking_id);
      console.log('========================');

      if (!data.booking_id || !data.show_id || selectedSeatIds.length === 0) {
        console.warn('Skipping seat booking: missing booking_id, show_id, or selected seats', data);
        return;
      }

      const headers = {
        'Content-Type': 'application/json',
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const payload = {
        user: parseInt(userId),
        show_id: parseInt(data.show_id) || 1,
        seat_ids: selectedSeatIds,
        seat_numbers: selectedSeatNumbers, // Include seat numbers as fallback for lookup
        booking_id: data.booking_id
      };

      console.log('Sending booking request:', JSON.stringify(payload, null, 2));

      const response = await fetch('http://127.0.0.1:8000/api/book-seats/', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(payload)
      });

      const responseData = await response.json().catch(() => ({ error: 'Failed to parse response' }));
      console.log(`Book seats response (${response.status}):`, JSON.stringify(responseData, null, 2));

      if (!response.ok) {
        console.error('Booking failed with status', response.status, ':', responseData);
        if (response.status === 400) {
          console.warn('Bad request - possible reasons:', {
            missingShow: !data.show_id,
            missingSeats: selectedSeatIds.length === 0,
            seatsFound: selectedSeatIds.length,
            showId: data.show_id
          });
        }
      } else {
        console.log('✅ Seats booked successfully:', responseData);
      }
    } catch (error) {
      console.error('❌ Error booking seats:', error);
    }
  };

  if (!bookingData) {
    return <div className="text-center py-5">Loading...</div>;
  }

  const handleDownloadTicket = () => {
    // Create printable ticket content
    const ticketContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Movie Ticket - ${bookingData.booking_id}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .ticket { border: 2px solid #28a745; padding: 20px; max-width: 600px; margin: 0 auto; }
          .header { text-align: center; color: #28a745; margin-bottom: 20px; }
          .details { margin-bottom: 15px; }
          .label { font-weight: bold; }
          .divider { border-top: 1px solid #eee; margin: 15px 0; }
          .footer { text-align: center; font-size: 12px; color: #666; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="ticket">
          <div class="header">
            <h1>🎬 CineSphere</h1>
            <h2>Movie Ticket</h2>
          </div>

          <div class="details">
            <p><span class="label">Booking ID:</span> ${bookingData.booking_id}</p>
            <p><span class="label">Movie:</span> ${bookingData.movie_name}</p>
            <p><span class="label">Theatre:</span> ${bookingData.theatre_name}</p>
            <p><span class="label">Date & Time:</span> ${bookingData.show_date} • ${bookingData.show_time}</p>
            <p><span class="label">Seats:</span> ${bookingData.selected_seats.join(', ')}</p>
            <p><span class="label">Tickets:</span> ${bookingData.ticket_count}</p>
            <p><span class="label">Total Paid:</span> ₹${bookingData.total_price}</p>
            <p><span class="label">Payment Method:</span> ${bookingData.payment_method}</p>
            <p><span class="label">Transaction ID:</span> ${bookingData.transaction_id}</p>
          </div>

          <div class="divider"></div>

          <div class="details">
            <p><span class="label">Booked By:</span> ${bookingData.user_name}</p>
            <p><span class="label">Email:</span> ${bookingData.user_email}</p>
            <p><span class="label">Phone:</span> ${bookingData.user_phone}</p>
            <p><span class="label">Booking Date:</span> ${bookingData.booking_date} • ${bookingData.booking_time}</p>
          </div>

          <div class="footer">
            <p>Please carry valid ID proof while entering theatre.</p>
            <p>Terms & Conditions Apply</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Open print window
    const printWindow = window.open('', '_blank');
    printWindow.document.write(ticketContent);
    printWindow.document.close();
    printWindow.print();
  };

  const handleGoHome = () => {
    // Clear booking data from localStorage
    localStorage.removeItem('bookingData');
    localStorage.removeItem('paymentResponse');
    localStorage.removeItem('paymentStatus');
    localStorage.removeItem('donationAmount');
    localStorage.removeItem('orderTotal');

    navigate('/');
  };

  return (
    <div className="success-container">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="confetti-container">
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
          <div className="confetti"></div>
        </div>
      )}

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            {/* Success Card */}
            <div className="card success-card shadow-lg">
              <div className="card-body text-center">
                {/* Success Icon */}
                <div className="success-icon">
                  <div className="success-circle">
                    ✓
                  </div>
                </div>

                {/* Success Heading */}
                <h1 className="success-title">Payment Successful 🎉</h1>
                <p className="success-subtitle">
                  Your movie tickets have been booked successfully.
                </p>

                {/* Booking ID Badge */}
                <div className="booking-id-badge">
                  Booking ID: <strong>{bookingData.booking_id}</strong>
                </div>
              </div>
            </div>

            {/* Booking Summary Card */}
            <div className="card booking-summary-card shadow">
              <div className="card-body">
                <h5 className="card-title">Booking Summary</h5>

                <div className="summary-grid">
                  <div className="summary-item">
                    <span className="summary-label">Movie</span>
                    <span className="summary-value">{bookingData.movie_name}</span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Theatre</span>
                    <span className="summary-value">{bookingData.theatre_name}</span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Date & Time</span>
                    <span className="summary-value">
                      {bookingData.show_date} • {bookingData.show_time}
                    </span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Seats</span>
                    <span className="summary-value">
                      {bookingData.selected_seats.join(', ')}
                    </span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Tickets</span>
                    <span className="summary-value">{bookingData.ticket_count}</span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Total Paid</span>
                    <span className="summary-value total-amount">₹{bookingData.total_price}</span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Payment Method</span>
                    <span className="summary-value">{bookingData.payment_method}</span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Transaction ID</span>
                    <span className="summary-value transaction-id">{bookingData.transaction_id}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* User Details Card */}
            <div className="card user-details-card shadow">
              <div className="card-body">
                <h5 className="card-title">Booking Details</h5>

                <div className="user-details">
                  <div className="user-detail-item">
                    <span className="detail-label">Booked By</span>
                    <span className="detail-value">{bookingData.user_name}</span>
                  </div>

                  <div className="user-detail-item">
                    <span className="detail-label">Email</span>
                    <span className="detail-value">{bookingData.user_email}</span>
                  </div>

                  <div className="user-detail-item">
                    <span className="detail-label">Phone</span>
                    <span className="detail-value">{bookingData.user_phone}</span>
                  </div>

                  <div className="user-detail-item">
                    <span className="detail-label">Booking Date</span>
                    <span className="detail-value">
                      {bookingData.booking_date} • {bookingData.booking_time}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ticket Notice Card */}
            <div className="card ticket-notice-card shadow">
              <div className="card-body">
                <div className="notice-icon">🎫</div>
                <h5 className="notice-title">Important Notice</h5>

                <div className="notice-content">
                  <p className="notice-text">
                    Please carry valid ID proof while entering theatre.
                  </p>
                  <p className="notice-text">
                    Your e-ticket has been sent to your registered email and phone number.
                  </p>
                  <p className="notice-text">
                    Show this booking confirmation at the theatre counter if required.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button
                className="btn btn-success btn-lg me-3"
                onClick={handleDownloadTicket}
              >
                📥 Download Ticket
              </button>

              <button
                className="btn btn-outline-primary btn-lg"
                onClick={handleGoHome}
              >
                🏠 Go to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
