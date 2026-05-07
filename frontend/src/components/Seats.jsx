import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";

// Function to generate unique booking ID
const generateUniqueBookingId = () => {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substr(2, 6);
  const uniqueId = `BK${timestamp}${randomPart}`.toUpperCase();
  return uniqueId;
};

// Cinema layout: 10 rows (A-J), 20 seats per row
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const SEATS_PER_ROW = 20;

function Seats() {
  const { id: paramShowId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state || {};
  const showId = locationState.showId || paramShowId; // Use state showId first, fallback to params
  
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loadError, setLoadError] = useState(false);
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const authToken = localStorage.getItem("authToken");
  const [showDetails, setShowDetails] = useState({
    movie: { name: locationState.movieName || "Selected Movie" },
    theater: locationState.theater || "Galaxy Cinema",
    time: locationState.time || "7:00 PM",
    screen: locationState.screen || "Screen 1",
    date: locationState.date || "2026-04-11"
  });

  useEffect(() => {
    if (showId) {
      fetchSeats();
    } else {
      console.error("No showId provided");
      navigate('/'); // Redirect to home if no showId
    }
  }, [showId]);

  const fetchSeats = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      const response = await axios.get(`http://127.0.0.1:8000/api/seats/${showId}/`, { headers });
      setSeats(response.data);
      setLoadError(false);
    } catch (error) {
      console.error('Error fetching seats:', error);
      setLoadError(true);
    }
  };

  // Get seat by row and number
  const getSeatByNumber = (row, seatNum) => {
    const seatNumber = `${row}${seatNum}`;
    return seats.find(s => s.seat_number === seatNumber);
  };

  // Get seat category based on row
  // Front rows (A-C, nearest screen): Silver ₹150
  // Middle rows (D-G): Gold ₹220
  // Back rows (H-J, farthest from screen): Platinum ₹300
  const getSeatCategory = (row) => {
    if (['A', 'B', 'C'].includes(row)) return { name: 'Silver', price: 150 };
    if (['D', 'E', 'F', 'G'].includes(row)) return { name: 'Gold', price: 220 };
    return { name: 'Platinum', price: 300 };
  };

  const toggleSeat = (seat) => {
    if (!seat || seat.is_booked) return;

    if (selectedSeats.includes(seat.id)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat.id));
    } else {
      setSelectedSeats([...selectedSeats, seat.id]);
    }
  };

  const getSeatStatus = (seat) => {
    if (!seat) return 'unavailable';
    if (seat.is_booked) return 'booked';
    if (selectedSeats.includes(seat.id)) return 'selected';
    return 'available';
  };

  const totalPrice = seats
    .filter(seat => selectedSeats.includes(seat.id))
    .reduce((sum, seat) => sum + seat.price, 0);

  const selectedSeatDetails = seats.filter(seat => selectedSeats.includes(seat.id));

  const handleBook = () => {
    if (!isLoggedIn) {
      alert('Please login to book tickets!');
      navigate('/login');
      return;
    }

    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    // Store booking data in localStorage
    const bookingData = {
      booking_id: generateUniqueBookingId(),
      show_id: parseInt(showId), // Ensure it's an integer
      movie_name: showDetails.movie?.name || 'Selected Movie',
      theatre_name: showDetails.theater || 'Galaxy Cinema',
      show_date: showDetails.date || '2026-04-11',
      show_time: showDetails.time || '7:00 PM',
      language: 'Tamil', // Default, can be made dynamic later
      format: '2D', // Default, can be made dynamic later
      selected_seats: selectedSeatDetails.map(seat => seat.seat_number),
      ticket_count: selectedSeats.length,
      ticket_price: selectedSeatDetails.length > 0 ? selectedSeatDetails[0].price : 0,
      convenience_fee: Math.round(totalPrice * 0.05), // 5% convenience fee
      total_price: totalPrice + Math.round(totalPrice * 0.05),
      seat_details: selectedSeatDetails
    };

    localStorage.setItem('bookingData', JSON.stringify(bookingData));

    // Navigate to contact details
    navigate('/contact');
  };

  return (
    <div style={styles.mainContainer}>
      <style>{styles.css}</style>
      
      {/* Top Header Card */}
      <div style={styles.headerCard}>
        <button 
          style={styles.backButton}
          onClick={() => navigate(-1)}
          title="Go back"
        >
          ← Back
        </button>
        
        <div style={styles.headerContent}>
          <h1 style={styles.headerTitle}>{showDetails.movie?.name || 'Movie Name'}</h1>
          <div style={styles.headerMeta}>
            <span style={styles.metaBadge}>🎬 {showDetails.theater}</span>
            <span style={styles.metaBadge}>📅 {showDetails.date}</span>
            <span style={styles.metaBadge}>🕐 {showDetails.time}</span>
            <span style={styles.metaBadge}>🗣️ Tamil</span>
            <span style={styles.metaBadge}>📺 2D</span>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {loadError && (
        <div style={styles.errorContainer}>
          <p style={styles.errorText}>⚠️ Unable to load seats. Please refresh.</p>
          <button 
            style={styles.refreshButton}
            onClick={fetchSeats}
          >
            Retry
          </button>
        </div>
      )}

      {/* Seat Selection Section */}
      {!loadError && seats.length > 0 && (
        <>
          {/* Seat Layout Container */}
          <div style={styles.seatLayoutWrapper}>
            <div style={styles.seatLayoutContainer}>
              
              {/* Screen */}
              <div style={styles.screenSection}>
                <svg style={styles.screenCurve} viewBox="0 0 100 30" preserveAspectRatio="none">
                  <defs>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  <path d="M 0 25 Q 50 5 100 25" stroke="#E50914" strokeWidth="2.5" fill="none" filter="url(#glow)" />
                </svg>
                <div style={styles.screenText}>SCREEN THIS WAY</div>
              </div>

              {/* Seats Grid */}
              <div style={styles.seatsGrid}>
                {ROWS.map((row) => {
                  const category = getSeatCategory(row);
                  const leftSeats = [];
                  const centerSeats = [];
                  const rightSeats = [];

                  // Left block: seats 1-8
                  for (let i = 1; i <= 8; i++) {
                    const seat = getSeatByNumber(row, i);
                    leftSeats.push(
                      <SeatButton
                        key={`${row}-${i}`}
                        seat={seat}
                        status={getSeatStatus(seat)}
                        onToggle={toggleSeat}
                        category={category}
                      />
                    );
                  }

                  // Center block: seats 9-12
                  for (let i = 9; i <= 12; i++) {
                    const seat = getSeatByNumber(row, i);
                    centerSeats.push(
                      <SeatButton
                        key={`${row}-${i}`}
                        seat={seat}
                        status={getSeatStatus(seat)}
                        onToggle={toggleSeat}
                        category={category}
                      />
                    );
                  }

                  // Right block: seats 13-20
                  for (let i = 13; i <= 20; i++) {
                    const seat = getSeatByNumber(row, i);
                    rightSeats.push(
                      <SeatButton
                        key={`${row}-${i}`}
                        seat={seat}
                        status={getSeatStatus(seat)}
                        onToggle={toggleSeat}
                        category={category}
                      />
                    );
                  }

                  // Show category label every 3 rows
                  const showCategoryLabel = 
                    (row === 'A') ? 'Silver ₹150' :
                    (row === 'D') ? 'Gold ₹220' :
                    (row === 'H') ? 'Platinum ₹300' : null;

                  return (
                    <div key={row}>
                      {showCategoryLabel && (
                        <div style={styles.categoryLabel}>{showCategoryLabel}</div>
                      )}
                      <div style={styles.seatRowWithLabel}>
                        {/* Row Label */}
                        <div style={styles.rowLabel}>{row}</div>

                        {/* Seat Row */}
                        <div style={styles.seatRow}>
                          {/* Left Block */}
                          <div style={styles.seatBlock}>
                            {leftSeats}
                          </div>

                          {/* Left Aisle */}
                          <div style={styles.aisle}></div>

                          {/* Center Block */}
                          <div style={styles.seatBlock}>
                            {centerSeats}
                          </div>

                          {/* Right Aisle */}
                          <div style={styles.aisle}></div>

                          {/* Right Block */}
                          <div style={styles.seatBlock}>
                            {rightSeats}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div style={styles.legendContainer}>
            <div style={styles.legendGrid}>
              <div style={styles.legendSection}>
                <div style={styles.legendTitle}>SEAT AVAILABILITY</div>
                <div style={styles.legendItems}>
                  <div style={styles.legendItem}>
                    <div style={{ ...styles.legendBox, backgroundColor: '#fff', border: '2px solid #10B981' }}></div>
                    <span style={styles.legendLabel}>Available</span>
                  </div>
                  <div style={styles.legendItem}>
                    <div style={{ ...styles.legendBox, backgroundColor: '#0066FF' }}></div>
                    <span style={styles.legendLabel}>Selected</span>
                  </div>
                  <div style={styles.legendItem}>
                    <div style={{ ...styles.legendBox, backgroundColor: '#D1D5DB' }}></div>
                    <span style={styles.legendLabel}>Booked</span>
                  </div>
                </div>
              </div>

              <div style={styles.legendSection}>
                <div style={styles.legendTitle}>SEAT CATEGORIES</div>
                <div style={styles.legendItems}>
                  <div style={styles.legendItem}>
                    <div style={{ ...styles.legendBox, backgroundColor: '#E5E7EB', border: '2px solid #9CA3AF' }}></div>
                    <span style={styles.legendLabel}>Silver - ₹150 (Front rows A-C)</span>
                  </div>
                  <div style={styles.legendItem}>
                    <div style={{ ...styles.legendBox, backgroundColor: '#FCD34D', border: '2px solid #F59E0B' }}></div>
                    <span style={styles.legendLabel}>Gold - ₹220 (Middle rows D-G)</span>
                  </div>
                  <div style={styles.legendItem}>
                    <div style={{ ...styles.legendBox, backgroundColor: '#F3F4F6', border: '2px solid #9CA3AF' }}></div>
                    <span style={styles.legendLabel}>Platinum - ₹300 (Back rows H-J)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Bottom Booking Card */}
      <div style={styles.bookingCard}>
        <div style={styles.bookingCardContent}>
          <div style={styles.bookingSummary}>
            <div style={styles.summarySection}>
              <div style={styles.summaryLabel}>Selected Seats:</div>
              {selectedSeatDetails.length > 0 ? (
                <div style={styles.seatNumbersDisplay}>
                  {selectedSeatDetails.map(seat => seat.seat_number).sort().join(', ')}
                </div>
              ) : (
                <div style={styles.noSeatsText}>No seats selected</div>
              )}
            </div>
            
            <div style={styles.summaryDivider}></div>

            <div style={styles.summarySection}>
              <div style={styles.summaryLabel}>Tickets: {selectedSeats.length}</div>
              <div style={styles.totalPrice}>₹{totalPrice}</div>
            </div>
          </div>

          <button 
            style={{
              ...styles.bookButton,
              opacity: selectedSeats.length > 0 ? 1 : 0.6,
              cursor: selectedSeats.length > 0 ? 'pointer' : 'not-allowed'
            }}
            onMouseEnter={(e) => {
              if (selectedSeats.length > 0) {
                e.target.style.backgroundColor = '#C1121F';
                e.target.style.transform = 'scale(1.02)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#E50914';
              e.target.style.transform = 'scale(1)';
            }}
            onClick={handleBook}
            disabled={selectedSeats.length === 0}
          >
            {selectedSeats.length > 0 ? 'PROCEED' : 'Select Seats'}
          </button>
        </div>
      </div>
    </div>
  );
}

function SeatButton({ seat, status, onToggle, category }) {
  const getButtonStyle = () => {
    const baseStyle = {
      width: '36px',
      height: '36px',
      margin: '3px',
      border: 'none',
      borderRadius: '4px',
      cursor: status === 'booked' || status === 'unavailable' ? 'not-allowed' : 'pointer',
      fontSize: '11px',
      fontWeight: '700',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s ease',
      opacity: status === 'booked' || status === 'unavailable' ? 0.4 : 1,
      position: 'relative',
    };

    switch (status) {
      case 'available':
        return {
          ...baseStyle,
          backgroundColor: '#fff',
          border: '2px solid #10B981',
          color: '#1F2937',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
        };
      case 'selected':
        return {
          ...baseStyle,
          backgroundColor: '#0066FF',
          color: '#fff',
          border: 'none',
          boxShadow: '0 4px 12px rgba(0, 102, 255, 0.4)',
          transform: 'scale(1.05)',
        };
      case 'booked':
        return {
          ...baseStyle,
          backgroundColor: '#D1D5DB',
          color: '#9CA3AF',
          border: 'none',
        };
      case 'unavailable':
        return {
          ...baseStyle,
          backgroundColor: '#F3F4F6',
          color: '#D1D5DB',
        };
      default:
        return baseStyle;
    }
  };

  if (!seat) {
    return <div style={{ width: '36px', height: '36px', margin: '3px' }}></div>;
  }

  return (
    <button
      style={getButtonStyle()}
      onClick={() => onToggle(seat)}
      disabled={status === 'booked' || status === 'unavailable'}
      title={`${seat.seat_number} - ₹${seat.price} (${seat.seat_type})`}
      onMouseEnter={(e) => {
        if (status === 'available') {
          e.target.style.backgroundColor = '#D1FAE5';
          e.target.style.borderColor = '#059669';
          e.target.style.boxShadow = '0 2px 6px rgba(16, 185, 129, 0.3)';
        }
      }}
      onMouseLeave={(e) => {
        if (status === 'available') {
          e.target.style.backgroundColor = '#fff';
          e.target.style.borderColor = '#10B981';
          e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.08)';
        }
      }}
    >
      {seat.seat_number.replace(/\D/g, '')}
    </button>
  );
}

const styles = {
  css: `
    * {
      box-sizing: border-box;
    }
  `,
  mainContainer: {
    minHeight: '100vh',
    backgroundColor: '#F3F4F6',
    padding: '20px',
    paddingBottom: '140px',
  },
  
  // ===== HEADER CARD =====
  headerCard: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '20px 24px',
    marginBottom: '24px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    maxWidth: '1100px',
    margin: '0 auto 24px',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: '20px',
    left: '24px',
    backgroundColor: '#F3F4F6',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151',
    transition: 'all 0.2s ease',
    '&:hover': {
      backgroundColor: '#E5E7EB',
    },
  },
  headerContent: {
    paddingLeft: '60px',
  },
  headerTitle: {
    margin: '0 0 12px 0',
    fontSize: '28px',
    fontWeight: '700',
    color: '#1F2937',
  },
  headerMeta: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  metaBadge: {
    backgroundColor: '#F3F4F6',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#374151',
    whiteSpace: 'nowrap',
  },

  // ===== ERROR =====
  errorContainer: {
    backgroundColor: '#FEE2E2',
    border: '1px solid #FCA5A5',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '24px',
    maxWidth: '1100px',
    margin: '0 auto 24px',
    textAlign: 'center',
  },
  errorText: {
    color: '#7F1D1D',
    margin: '0 0 12px 0',
    fontSize: '15px',
    fontWeight: '500',
  },
  refreshButton: {
    backgroundColor: '#DC2626',
    border: 'none',
    color: '#fff',
    padding: '10px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'background-color 0.2s ease',
  },

  // ===== SEAT LAYOUT =====
  seatLayoutWrapper: {
    display: 'flex',
    justifyContent: 'center',
    maxWidth: '1100px',
    margin: '0 auto 32px',
    width: '100%',
  },
  
  seatLayoutContainer: {
    backgroundColor: '#fff',
    padding: '40px 32px',
    borderRadius: '14px',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
    width: '100%',
  },

  // ===== SCREEN =====
  screenSection: {
    position: 'relative',
    marginBottom: '48px',
    textAlign: 'center',
  },
  screenCurve: {
    width: '100%',
    height: '40px',
    display: 'block',
    maxWidth: '500px',
    margin: '0 auto',
  },
  screenText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '13px',
    fontWeight: '700',
    color: '#E50914',
    letterSpacing: '2px',
    textShadow: '0 1px 3px rgba(229, 9, 20, 0.2)',
  },

  // ===== SEATS GRID =====
  seatsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },

  categoryLabel: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginTop: '20px',
    marginBottom: '12px',
    marginLeft: '50px',
    textAlign: 'left',
  },

  seatRowWithLabel: {
    display: 'flex',
    gap: '16px',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '8px',
  },

  rowLabel: {
    width: '40px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: '700',
    color: '#fff',
    backgroundColor: '#1F2937',
    borderRadius: '6px',
    flexShrink: 0,
  },

  seatRow: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '8px',
    flex: 1,
  },

  seatBlock: {
    display: 'flex',
    gap: '0px',
    justifyContent: 'center',
  },

  aisle: {
    width: '20px',
  },

  // ===== LEGEND =====
  legendContainer: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '32px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    maxWidth: '1100px',
    margin: '0 auto 32px',
  },

  legendGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '32px',
  },

  legendSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },

  legendTitle: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#1F2937',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },

  legendItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },

  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },

  legendBox: {
    width: '28px',
    height: '28px',
    borderRadius: '4px',
    flexShrink: 0,
  },

  legendLabel: {
    fontSize: '14px',
    color: '#4B5563',
    fontWeight: '500',
  },

  // ===== BOOKING CARD =====
  bookingCard: {
    position: 'fixed',
    bottom: '0',
    left: '0',
    right: '0',
    backgroundColor: '#fff',
    borderTop: '1px solid #E5E7EB',
    boxShadow: '0 -4px 16px rgba(0, 0, 0, 0.1)',
    padding: '16px 20px',
    zIndex: 100,
  },

  bookingCardContent: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '24px',
  },

  bookingSummary: {
    flex: 1,
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
  },

  summarySection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },

  summaryLabel: {
    fontSize: '12px',
    color: '#6B7280',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },

  seatNumbersDisplay: {
    fontSize: '15px',
    color: '#1F2937',
    fontWeight: '700',
  },

  noSeatsText: {
    fontSize: '14px',
    color: '#9CA3AF',
    fontStyle: 'italic',
  },

  summaryDivider: {
    width: '1px',
    height: '32px',
    backgroundColor: '#E5E7EB',
  },

  totalPrice: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#E50914',
  },

  bookButton: {
    backgroundColor: '#E50914',
    color: '#fff',
    border: 'none',
    padding: '14px 40px',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '700',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'all 0.2s ease',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    boxShadow: '0 2px 8px rgba(229, 9, 20, 0.25)',
  },
};

export default Seats;