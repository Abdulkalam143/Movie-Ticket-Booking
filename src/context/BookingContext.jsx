import React, { createContext, useState, useEffect } from 'react';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookingState, setBookingState] = useState({
    movie: null,
    theatre: null,
    show: null,
    selectedSeats: [],
    totalPrice: 0
  });

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings = localStorage.getItem('bookings');
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  const updateBooking = (updates) => {
    setBookingState(prev => {
      const newState = { ...prev, ...updates };
      // Recalculate price if seats change
      if (updates.selectedSeats) {
        const total = updates.selectedSeats.reduce((sum, seat) => sum + (newState.show?.price * seat.priceMultiplier), 0);
        newState.totalPrice = total;
      }
      return newState;
    });
  };

  const confirmBooking = () => {
    const newBooking = {
      id: `BK${Math.floor(Math.random() * 1000000)}`,
      date: new Date().toISOString(),
      ...bookingState
    };
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    
    // Reset state after booking
    setBookingState({
      movie: null,
      theatre: null,
      show: null,
      selectedSeats: [],
      totalPrice: 0
    });
    
    return newBooking.id;
  };

  return (
    <BookingContext.Provider value={{ bookingState, updateBooking, confirmBooking, bookings }}>
      {children}
    </BookingContext.Provider>
  );
};
