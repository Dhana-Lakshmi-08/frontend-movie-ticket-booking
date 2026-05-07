import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Payment.css';

// Function to generate unique booking ID
const generateUniqueBookingId = () => {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substr(2, 6);
  const uniqueId = `BK${timestamp}${randomPart}`.toUpperCase();
  return uniqueId;
};

const Payment = () => {
  const navigate = useNavigate();

  // Demo booking data
  const defaultBookingData = {
    booking_id: generateUniqueBookingId(),
    movie_name: 'The Quantum Paradox',
    theatre_name: 'PVR Cinemas - Phoenix Mall',
    show_date: '16 Apr 2026',
    show_time: '07:30 PM',
    selected_seats: ['A1', 'A2', 'A3'],
    ticket_count: 3,
    ticket_price: 600,
    convenience_fee: 45,
    total_price: 645,
    user_name: 'Rajesh Kumar',
    user_email: 'rajesh.kumar@email.com',
    user_phone: '+91 9876543210',
  };

  const [bookingData, setBookingData] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('upi');
  const [paymentDetails, setPaymentDetails] = useState({
    upiId: '',
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    bankName: 'sbi',
    walletProvider: 'paytm'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedData = localStorage.getItem('bookingData');
    let data;
    if (storedData) {
      try {
        data = JSON.parse(storedData);
      } catch {
        data = defaultBookingData;
      }
    } else {
      data = defaultBookingData;
    }

    // Ensure booking_id is present
    if (!data.booking_id) {
      data.booking_id = generateUniqueBookingId();
    }

    setBookingData(data);
    localStorage.setItem('bookingData', JSON.stringify(data));
  }, []);

  if (!bookingData) {
    return <div className="text-center py-5">Loading...</div>;
  }

  // Validation functions
  const validateUPI = () => {
    let newErrors = {};
    if (!paymentDetails.upiId.trim()) {
      newErrors.upiId = 'UPI ID is required';
    } else if (!paymentDetails.upiId.includes('@')) {
      newErrors.upiId = 'Invalid UPI ID format (e.g., username@upi)';
    }
    return newErrors;
  };

  const validateCard = () => {
    let newErrors = {};
    if (!paymentDetails.cardNumber.trim()) {
      newErrors.cardNumber = 'Card number is required';
    } else if (!/^\d{16}$/.test(paymentDetails.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }
    if (!paymentDetails.cardHolder.trim()) {
      newErrors.cardHolder = 'Card holder name is required';
    }
    if (!paymentDetails.expiryDate.trim()) {
      newErrors.expiryDate = 'Expiry date is required';
    } else if (!/^\d{2}\/\d{2}$/.test(paymentDetails.expiryDate)) {
      newErrors.expiryDate = 'Format should be MM/YY';
    }
    if (!paymentDetails.cvv.trim()) {
      newErrors.cvv = 'CVV is required';
    } else if (!/^\d{3}$/.test(paymentDetails.cvv)) {
      newErrors.cvv = 'CVV must be 3 digits';
    }
    return newErrors;
  };

  const validateNetBanking = () => {
    return {};
  };

  const validateWallet = () => {
    return {};
  };

  const validatePayment = () => {
    let newErrors = {};

    switch (selectedPaymentMethod) {
      case 'upi':
        newErrors = validateUPI();
        break;
      case 'card':
        newErrors = validateCard();
        break;
      case 'netbanking':
        newErrors = validateNetBanking();
        break;
      case 'wallet':
        newErrors = validateWallet();
        break;
      case 'cash':
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handlePaymentDetailsChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails({
      ...paymentDetails,
      [name]: value
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Handle payment submission
  const handlePaymentSubmit = async () => {
    if (!validatePayment()) return;

    setIsLoading(true);

    try {
      const paymentPayload = {
        booking_id: bookingData.booking_id,
        user_name: bookingData.user_name,
        user_email: bookingData.user_email,
        amount: bookingData.total_price,
        payment_method: selectedPaymentMethod,
        payment_status: 'Success'
      };

      const token = localStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.post(
        'http://127.0.0.1:8000/api/payment/',
        paymentPayload,
        { headers }
      );

      // Save payment response
      localStorage.setItem('paymentResponse', JSON.stringify(response.data));
      localStorage.setItem('paymentStatus', 'Success');

      // Navigate to success page
      navigate('/success', {
        state: {
          bookingId: bookingData.booking_id,
          amount: bookingData.total_price
        }
      });
    } catch (error) {
      const message = error.response?.data?.error || 'Payment failed. Please try again.';
      alert(message);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  // Format card number with spaces
  const handleCardNumberInput = (e) => {
    let value = e.target.value.replace(/\s/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.replace(/(\d{4})/g, '$1 ').trim();
    setPaymentDetails({
      ...paymentDetails,
      cardNumber: formatted
    });
  };

  // Format expiry date
  const handleExpiryDateInput = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    setPaymentDetails({
      ...paymentDetails,
      expiryDate: value
    });
  };

  return (
    <div className="payment-container">
      {/* Header */}
      <div className="payment-header">
        <button className="btn-back" onClick={handleBack} aria-label="Go back">
          ←
        </button>
        <h1 className="header-title">Payment</h1>
      </div>

      {/* Main Content */}
      <div className="payment-content">
        {/* Booking Summary Card */}
        <div className="card booking-summary-card">
          <div className="card-body">
            <h5 className="card-title">Booking Summary</h5>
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
              <span className="summary-label">Booking ID</span>
              <span className="summary-value booking-id">{bookingData.booking_id}</span>
            </div>
          </div>
        </div>

        {/* Amount Card */}
        <div className="card amount-card">
          <div className="card-body">
            <h5 className="card-title">Amount Details</h5>
            <div className="amount-item">
              <span>Ticket Price ({bookingData.ticket_count} × ₹{bookingData.ticket_price / bookingData.ticket_count})</span>
              <span className="amount-value">₹{bookingData.ticket_price}</span>
            </div>
            <div className="amount-item">
              <span>Convenience Fee</span>
              <span className="amount-value">₹{bookingData.convenience_fee}</span>
            </div>
            <hr className="amount-divider" />
            <div className="amount-item total-amount">
              <span>Total Payable</span>
              <span className="amount-value">₹{bookingData.total_price}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="card payment-methods-card">
          <div className="card-body">
            <h5 className="card-title">Select Payment Method</h5>

            {/* UPI */}
            <div className="payment-method-group">
              <label className="payment-method-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={selectedPaymentMethod === 'upi'}
                  onChange={(e) => {
                    setSelectedPaymentMethod(e.target.value);
                    setErrors({});
                  }}
                  className="payment-method-input"
                />
                <span className="method-icon">📱</span>
                <span className="method-name">UPI</span>
              </label>
              {selectedPaymentMethod === 'upi' && (
                <div className="payment-method-form">
                  <input
                    type="text"
                    name="upiId"
                    placeholder="Enter UPI ID (e.g., name@upi)"
                    className="form-control"
                    value={paymentDetails.upiId}
                    onChange={handlePaymentDetailsChange}
                  />
                  {errors.upiId && <small className="text-danger">{errors.upiId}</small>}
                </div>
              )}
            </div>

            {/* Credit/Debit Card */}
            <div className="payment-method-group">
              <label className="payment-method-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={selectedPaymentMethod === 'card'}
                  onChange={(e) => {
                    setSelectedPaymentMethod(e.target.value);
                    setErrors({});
                  }}
                  className="payment-method-input"
                />
                <span className="method-icon">💳</span>
                <span className="method-name">Credit / Debit Card</span>
              </label>
              {selectedPaymentMethod === 'card' && (
                <div className="payment-method-form">
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card Number (16 digits)"
                    className="form-control"
                    value={paymentDetails.cardNumber}
                    onChange={handleCardNumberInput}
                    maxLength="19"
                  />
                  {errors.cardNumber && <small className="text-danger">{errors.cardNumber}</small>}

                  <input
                    type="text"
                    name="cardHolder"
                    placeholder="Card Holder Name"
                    className="form-control mt-2"
                    value={paymentDetails.cardHolder}
                    onChange={handlePaymentDetailsChange}
                  />
                  {errors.cardHolder && <small className="text-danger">{errors.cardHolder}</small>}

                  <div className="row mt-2">
                    <div className="col-6">
                      <input
                        type="text"
                        name="expiryDate"
                        placeholder="MM/YY"
                        className="form-control"
                        value={paymentDetails.expiryDate}
                        onChange={handleExpiryDateInput}
                        maxLength="5"
                      />
                      {errors.expiryDate && <small className="text-danger">{errors.expiryDate}</small>}
                    </div>
                    <div className="col-6">
                      <input
                        type="text"
                        name="cvv"
                        placeholder="CVV (3 digits)"
                        className="form-control"
                        value={paymentDetails.cvv}
                        onChange={handlePaymentDetailsChange}
                        maxLength="3"
                      />
                      {errors.cvv && <small className="text-danger">{errors.cvv}</small>}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Net Banking */}
            <div className="payment-method-group">
              <label className="payment-method-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="netbanking"
                  checked={selectedPaymentMethod === 'netbanking'}
                  onChange={(e) => {
                    setSelectedPaymentMethod(e.target.value);
                    setErrors({});
                  }}
                  className="payment-method-input"
                />
                <span className="method-icon">🏦</span>
                <span className="method-name">Net Banking</span>
              </label>
              {selectedPaymentMethod === 'netbanking' && (
                <div className="payment-method-form">
                  <select
                    name="bankName"
                    className="form-control"
                    value={paymentDetails.bankName}
                    onChange={handlePaymentDetailsChange}
                  >
                    <option value="sbi">SBI - State Bank of India</option>
                    <option value="hdfc">HDFC Bank</option>
                    <option value="icici">ICICI Bank</option>
                    <option value="axis">Axis Bank</option>
                  </select>
                </div>
              )}
            </div>

            {/* Wallet */}
            <div className="payment-method-group">
              <label className="payment-method-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="wallet"
                  checked={selectedPaymentMethod === 'wallet'}
                  onChange={(e) => {
                    setSelectedPaymentMethod(e.target.value);
                    setErrors({});
                  }}
                  className="payment-method-input"
                />
                <span className="method-icon">👛</span>
                <span className="method-name">Wallet</span>
              </label>
              {selectedPaymentMethod === 'wallet' && (
                <div className="payment-method-form">
                  <select
                    name="walletProvider"
                    className="form-control"
                    value={paymentDetails.walletProvider}
                    onChange={handlePaymentDetailsChange}
                  >
                    <option value="paytm">Paytm Wallet</option>
                    <option value="phonepe">PhonePe</option>
                    <option value="amazonpay">Amazon Pay</option>
                  </select>
                </div>
              )}
            </div>

            {/* Cash on Counter */}
            <div className="payment-method-group">
              <label className="payment-method-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={selectedPaymentMethod === 'cash'}
                  onChange={(e) => {
                    setSelectedPaymentMethod(e.target.value);
                    setErrors({});
                  }}
                  className="payment-method-input"
                />
                <span className="method-icon">💵</span>
                <span className="method-name">Cash on Counter</span>
              </label>
              {selectedPaymentMethod === 'cash' && (
                <div className="payment-method-form cash-notice">
                  Please pay ₹{bookingData.total_price} at the theatre counter before the show starts.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Spacer for sticky footer */}
        <div style={{ height: '120px' }}></div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky-footer">
        <div className="footer-left">
          <span className="footer-label">Total Amount</span>
          <span className="footer-amount">₹{bookingData.total_price}</span>
        </div>
        <button
          className="btn-pay-now"
          onClick={handlePaymentSubmit}
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : 'Pay Now'}
        </button>
      </div>
    </div>
  );
};

export default Payment;
