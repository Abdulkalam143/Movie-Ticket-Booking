import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateSeatMap } from '../services/mockData';
import { BookingContext } from '../context/BookingContext';
import { AuthContext } from '../context/AuthContext';
import './SeatSelection.css';

export default function SeatSelection() {
  const navigate = useNavigate();
  const { bookingState, updateBooking } = useContext(BookingContext);
  const { user } = useContext(AuthContext);
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    if (!bookingState.movie || !bookingState.show) {
      navigate('/');
      return;
    }
    // Generate fresh seat map only once per show session
    if (seats.length === 0) {
      setSeats(generateSeatMap());
    }
  }, [bookingState.movie?.id, bookingState.show?.id, navigate]);

  const handleSeatClick = (seat) => {
    if (seat.status === 'booked') return;

    const isSelected = selectedSeats.find(s => s.id === seat.id);
    let newSelection;
    if (isSelected) {
      newSelection = selectedSeats.filter(s => s.id !== seat.id);
    } else {
      // Limit selection to 10 seats
      if (selectedSeats.length >= 10) return;
      newSelection = [...selectedSeats, seat];
    }
    
    setSelectedSeats(newSelection);
    updateBooking({ selectedSeats: newSelection });
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) return;
    if (!user) {
      alert("Please login to proceed with booking.");
      return;
    }
    navigate('/summary');
  };

  // Group seats by category and then by row
  const groupedSeats = seats.reduce((acc, seat) => {
    if (!acc[seat.category]) acc[seat.category] = {};
    if (!acc[seat.category][seat.row]) acc[seat.category][seat.row] = [];
    acc[seat.category][seat.row].push(seat);
    return acc;
  }, {});

  if (!bookingState.movie) return null;

  return (
    <div className="seat-selection-page container">
      <div className="seat-header">
        <div className="seat-header-info">
          <h2>{bookingState.movie.title}</h2>
          <p>{bookingState.theatre.name} | {bookingState.show.date}, {bookingState.show.time}</p>
        </div>
      </div>

      <div className="seat-layout-container">
        <div className="seat-map-wrapper">
          <div className="screen-container">
            <div className="screen-line"></div>
            <div className="screen-text">All eyes this way</div>
          </div>

          <div className="seat-grid">
            {Object.entries(groupedSeats).map(([category, rows]) => (
              <div key={category} className="seat-category">
                <div className="category-name">
                  {category} - ₹{bookingState.show.price * Object.values(rows)[0][0].priceMultiplier}
                </div>
                {Object.entries(rows).map(([row, rowSeats]) => (
                  <div key={row} className="seat-row">
                    <div className="row-label">{row}</div>
                    {rowSeats.map(seat => (
                      <div 
                        key={seat.id} 
                        className={`seat ${seat.status} ${selectedSeats.find(s => s.id === seat.id) ? 'selected' : ''}`}
                        onClick={() => handleSeatClick(seat)}
                      >
                        {seat.col}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="seat-legend">
            <div className="legend-item">
              <div className="legend-box available"></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="legend-box selected"></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="legend-box booked"></div>
              <span>Booked</span>
            </div>
          </div>
        </div>

        <div className="booking-sidebar">
          <h3 className="sidebar-title">Booking Summary</h3>
          {selectedSeats.length > 0 ? (
            <>
              <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {selectedSeats.length} Ticket(s)
              </div>
              <div className="selected-seats-list">
                {selectedSeats.map(seat => (
                  <span key={seat.id} className="seat-badge">{seat.id}</span>
                ))}
              </div>
              
              <div className="price-row">
                <span>Tickets</span>
                <span>₹{bookingState.totalPrice}</span>
              </div>
              <div className="price-row">
                <span>Convenience Fee (10%)</span>
                <span>₹{(bookingState.totalPrice * 0.1).toFixed(2)}</span>
              </div>
              
              <div className="price-total">
                <span>Total Amount</span>
                <span>₹{(bookingState.totalPrice * 1.1).toFixed(2)}</span>
              </div>

              <button className="btn-primary btn-block" onClick={handleProceed}>
                Proceed to Pay
              </button>
            </>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem 0' }}>
              <p>Please select your seats to continue.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
