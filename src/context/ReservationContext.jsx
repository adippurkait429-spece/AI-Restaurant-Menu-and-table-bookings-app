import React, { createContext, useContext, useState } from 'react';

const ReservationContext = createContext();

export const useReservations = () => useContext(ReservationContext);

export const ReservationProvider = ({ children }) => {
  const [reservations, setReservations] = useState([]);

  const addReservation = (reservation) => {
    const newReservation = {
      ...reservation,
      id: `RSV-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed'
    };
    setReservations(prev => [newReservation, ...prev]);
    return newReservation;
  };

  const cancelReservation = (id) => {
    setReservations(prev =>
      prev.map(r => r.id === id ? { ...r, status: 'Cancelled' } : r)
    );
  };

  return (
    <ReservationContext.Provider value={{ reservations, addReservation, cancelReservation }}>
      {children}
    </ReservationContext.Provider>
  );
};
