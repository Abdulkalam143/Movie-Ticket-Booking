import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Building, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookingContext } from '../context/BookingContext';
import './BookingSummary.css';

export default function BookingSummary() {
  const { bookingState, confirmBooking } = useContext(BookingContext);
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  if (!isSuccess && (!bookingState.movie || bookingState.selectedSeats.length === 0)) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>No booking in progress</h2>
        <button className="btn-primary" onClick={() => navigate('/')} style={{ marginTop: '1rem' }}>
          Go to Home
        </button>
      </div>
    );
  }

  const handlePayment = () => {
    // Simulate API call
    setTimeout(() => {
      const id = confirmBooking();
      setBookingId(id);
      setIsSuccess(true);
    }, 1500);
  };

  const totalAmount = (bookingState.totalPrice * 1.1).toFixed(2);

  return (
    <div className="booking-summary-page container">
      <AnimatePresence>
        {isSuccess ? (
          <motion.div 
            className="summary-card success-modal"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="success-icon">
              <Check size={40} />
            </div>
            <h2>Booking Confirmed!</h2>
            <p>Your booking ID is <strong>{bookingId}</strong></p>
            <p>We have sent the tickets to your email address.</p>
            <button className="btn-primary" onClick={() => navigate('/profile')}>
              View My Bookings
            </button>
          </motion.div>
        ) : (
          <div className="summary-container">
            <div className="summary-card">
              <h2>Booking Summary</h2>
              <div className="movie-summary-details">
                <img src={bookingState.movie.image} alt={bookingState.movie.title} />
                <div className="movie-summary-info">
                  <h3>{bookingState.movie.title}</h3>
                  <p>{bookingState.movie.language} | {bookingState.show.format}</p>
                  <p>{bookingState.theatre.name}, {bookingState.theatre.location}</p>
                  <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>
                    {bookingState.show.date} | {bookingState.show.time}
                  </p>
                </div>
              </div>
              
              <div className="price-breakdown">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span>Tickets ({bookingState.selectedSeats.length} x {bookingState.selectedSeats.map(s=>s.id).join(', ')})</span>
                  <span>₹{bookingState.totalPrice}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span>Convenience Fee (10%)</span>
                  <span>₹{(bookingState.totalPrice * 0.1).toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                  <span>Sub Total</span>
                  <span>₹{totalAmount}</span>
                </div>
              </div>
            </div>

            <div className="payment-card">
              <h2>Payment Options</h2>
              <div className="payment-methods">
                <div 
                  className={`payment-method ${paymentMethod === 'upi' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('upi')}
                >
                  <Smartphone size={24} />
                  <span>UPI (GPay, PhonePe, Paytm)</span>
                </div>
                <div 
                  className={`payment-method ${paymentMethod === 'card' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <CreditCard size={24} />
                  <span>Credit / Debit Card</span>
                </div>
                <div 
                  className={`payment-method ${paymentMethod === 'netbanking' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('netbanking')}
                >
                  <Building size={24} />
                  <span>Net Banking</span>
                </div>
              </div>
              
              <button 
                className="btn-primary" 
                style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                onClick={handlePayment}
              >
                Pay ₹{totalAmount}
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
