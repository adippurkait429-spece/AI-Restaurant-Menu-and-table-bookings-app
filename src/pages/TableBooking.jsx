import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, Users, CheckCircle2, User, Phone, Mail, MessageSquare, ArrowLeft, ArrowRight, MapPin, Utensils, ClipboardList } from 'lucide-react';
import { useReservations } from '../context/ReservationContext';
import './TableBooking.css';

const MOCK_TABLES = [
  { id: 1, name: 'Window Seat', seats: 2, status: 'available', x: 10, y: 15, type: 'couple' },
  { id: 2, name: 'Corner Booth', seats: 2, status: 'booked', x: 30, y: 15, type: 'couple' },
  { id: 3, name: 'Family Table', seats: 4, status: 'available', x: 60, y: 15, type: 'family' },
  { id: 4, name: 'Patio View', seats: 4, status: 'available', x: 85, y: 15, type: 'family' },
  { id: 5, name: 'VIP Lounge', seats: 6, status: 'booked', x: 60, y: 50, type: 'vip' },
  { id: 6, name: 'Garden Seat', seats: 2, status: 'available', x: 10, y: 50, type: 'couple' },
  { id: 7, name: 'Grand Table', seats: 8, status: 'available', x: 30, y: 50, type: 'party' },
  { id: 8, name: 'Terrace', seats: 4, status: 'available', x: 85, y: 50, type: 'family' },
  { id: 9, name: 'Bar Side', seats: 2, status: 'available', x: 10, y: 82, type: 'couple' },
  { id: 10, name: 'Center Stage', seats: 6, status: 'available', x: 45, y: 82, type: 'vip' },
  { id: 11, name: 'Private Room', seats: 8, status: 'available', x: 80, y: 82, type: 'party' },
];

const MENU_HIGHLIGHTS = [
  { name: 'Truffle Risotto', price: '$24', img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=200&q=80' },
  { name: 'Grilled Salmon', price: '$28', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=200&q=80' },
  { name: 'Wagyu Steak', price: '$45', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=200&q=80' },
  { name: 'Pasta Carbonara', price: '$19', img: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200&q=80' },
  { name: 'Tiramisu', price: '$12', img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200&q=80' },
  { name: 'Bruschetta', price: '$9', img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=200&q=80' },
];

const TIME_SLOTS = [
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30'
];

const TableBooking = () => {
  const navigate = useNavigate();
  const { addReservation } = useReservations();
  const [step, setStep] = useState(1); // 1: details, 2: table select, 3: menu & confirm, 4: success
  const [confirmationData, setConfirmationData] = useState(null);
  
  const today = new Date().toISOString().split('T')[0];
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    email: '',
    phone: '',
    date: today,
    time: '19:00',
    guests: 2,
    specialRequest: ''
  });
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedMenuItems, setSelectedMenuItems] = useState([]);
  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const newErrors = {};
    if (!bookingDetails.name.trim()) newErrors.name = 'Name is required';
    if (!bookingDetails.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(bookingDetails.email)) newErrors.email = 'Invalid email';
    if (!bookingDetails.phone.trim()) newErrors.phone = 'Phone is required';
    if (!bookingDetails.date) newErrors.date = 'Date is required';
    if (!bookingDetails.time) newErrors.time = 'Time is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSelectTable = (table) => {
    if (table.status === 'available' && table.seats >= bookingDetails.guests) {
      setSelectedTable(table);
    }
  };

  const handleGoToMenu = () => {
    if (selectedTable) {
      setStep(3);
    }
  };

  const toggleMenuItem = (item) => {
    setSelectedMenuItems(prev => {
      const exists = prev.find(m => m.name === item.name);
      if (exists) return prev.filter(m => m.name !== item.name);
      return [...prev, item];
    });
  };

  const handleConfirmBooking = () => {
    const reservation = addReservation({
      ...bookingDetails,
      table: selectedTable,
      menuItems: [...selectedMenuItems],
    });
    setConfirmationData(reservation);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setBookingDetails({ name: '', email: '', phone: '', date: today, time: '19:00', guests: 2, specialRequest: '' });
    setSelectedTable(null);
    setSelectedMenuItems([]);
    setErrors({});
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="page-wrapper booking-page">
      <div className="container">
        
        <div className="booking-header text-center">
          <h1>Reserve Your <span className="gradient-text">Table</span></h1>
          <p>Experience the perfect dining atmosphere — book in minutes</p>
          
          <div className="booking-steps">
            <div className={`step-indicator ${step >= 1 ? 'active' : ''}`}>
              <span className="step-num">1</span> Your Details
            </div>
            <div className="step-line"></div>
            <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>
              <span className="step-num">2</span> Select Table
            </div>
            <div className="step-line"></div>
            <div className={`step-indicator ${step >= 3 ? 'active' : ''}`}>
              <span className="step-num">3</span> Menu & Confirm
            </div>
            <div className="step-line"></div>
            <div className={`step-indicator ${step >= 4 ? 'active' : ''}`}>
              <span className="step-num">4</span> Done!
            </div>
          </div>
        </div>

        <div className="booking-content glass-panel">
          <AnimatePresence mode="wait">
            
            {/* ===== STEP 1: PERSONAL DETAILS ===== */}
            {step === 1 && (
              <motion.div 
                key="step1"
                className="booking-form"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
              >
                <h2 className="step-title"><User size={22} /> Your Details</h2>

                <div className="form-grid">
                  <div className="form-group">
                    <label><User size={14}/> Full Name *</label>
                    <input 
                      type="text" 
                      value={bookingDetails.name}
                      onChange={(e) => setBookingDetails({...bookingDetails, name: e.target.value})}
                      placeholder="John Doe"
                      className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label><Mail size={14}/> Email *</label>
                    <input 
                      type="email" 
                      value={bookingDetails.email}
                      onChange={(e) => setBookingDetails({...bookingDetails, email: e.target.value})}
                      placeholder="john@example.com"
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label><Phone size={14}/> Phone *</label>
                    <input 
                      type="tel" 
                      value={bookingDetails.phone}
                      onChange={(e) => setBookingDetails({...bookingDetails, phone: e.target.value})}
                      placeholder="+91 98765 43210"
                      className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                  <div className="form-group">
                    <label><Users size={14}/> Number of Guests</label>
                    <select 
                      value={bookingDetails.guests}
                      onChange={(e) => setBookingDetails({...bookingDetails, guests: parseInt(e.target.value)})}
                    >
                      {[1,2,3,4,5,6,7,8].map(num => (
                        <option key={num} value={num}>{num} Person{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label><CalendarIcon size={14}/> Date *</label>
                    <input 
                      type="date" 
                      value={bookingDetails.date}
                      min={today}
                      onChange={(e) => setBookingDetails({...bookingDetails, date: e.target.value})}
                      className={errors.date ? 'error' : ''}
                    />
                    {errors.date && <span className="error-text">{errors.date}</span>}
                  </div>
                  <div className="form-group">
                    <label><Clock size={14}/> Preferred Time *</label>
                    <select 
                      value={bookingDetails.time}
                      onChange={(e) => setBookingDetails({...bookingDetails, time: e.target.value})}
                    >
                      {TIME_SLOTS.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{marginTop: 'var(--spacing-2)'}}>
                  <label><MessageSquare size={14}/> Special Requests (Optional)</label>
                  <textarea 
                    rows="3"
                    value={bookingDetails.specialRequest}
                    onChange={(e) => setBookingDetails({...bookingDetails, specialRequest: e.target.value})}
                    placeholder="Birthday celebration, high chair needed, allergies..."
                  ></textarea>
                </div>

                <button 
                  className="btn-primary" 
                  onClick={handleNextStep}
                  style={{marginTop: 'var(--spacing-6)', width: '100%'}}
                >
                  Find Available Tables <ArrowRight size={18} />
                </button>
              </motion.div>
            )}

            {/* ===== STEP 2: TABLE SELECTION ===== */}
            {step === 2 && (
              <motion.div 
                key="step2"
                className="table-selection"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
              >
                <h2 className="step-title"><MapPin size={22} /> Choose Your Table</h2>
                <p className="step-desc">For {bookingDetails.guests} guest{bookingDetails.guests > 1 ? 's' : ''} on {formatDate(bookingDetails.date)} at {bookingDetails.time}</p>

                <div className="table-legend">
                  <div className="legend-item"><div className="color-box available"></div> Available</div>
                  <div className="legend-item"><div className="color-box booked"></div> Booked</div>
                  <div className="legend-item"><div className="color-box selected"></div> Selected</div>
                  <div className="legend-item"><div className="color-box disabled-box"></div> Too Small</div>
                </div>

                <div className="restaurant-floor">
                  <div className="floor-label">Restaurant Floor Plan</div>
                  {MOCK_TABLES.map(table => {
                    const isMatch = table.seats >= bookingDetails.guests;
                    const isSelected = selectedTable?.id === table.id;
                    let className = 'table-unit ';
                    
                    if (table.status === 'booked') className += 'booked ';
                    else if (!isMatch) className += 'disabled ';
                    else if (isSelected) className += 'selected ';
                    else className += 'available ';

                    return (
                      <motion.div 
                        key={table.id}
                        className={className}
                        style={{ left: `${table.x}%`, top: `${table.y}%` }}
                        whileHover={table.status === 'available' && isMatch ? { scale: 1.15 } : {}}
                        whileTap={table.status === 'available' && isMatch ? { scale: 0.95 } : {}}
                        onClick={() => handleSelectTable(table)}
                      >
                        <div className="table-shape">
                          <Users size={14} />
                          <span>{table.seats}</span>
                        </div>
                        <span className="table-name">{table.name}</span>
                      </motion.div>
                    );
                  })}
                </div>

                {selectedTable && (
                  <motion.div 
                    className="selected-table-info"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <CheckCircle2 size={18} color="var(--success)" />
                    <span>Selected: <strong>{selectedTable.name}</strong> — Table #{selectedTable.id} (Seats {selectedTable.seats})</span>
                  </motion.div>
                )}

                <div className="booking-actions">
                  <button className="btn-secondary" onClick={() => setStep(1)}>
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button 
                    className="btn-primary" 
                    onClick={handleGoToMenu}
                    disabled={!selectedTable}
                  >
                    View Menu & Confirm <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ===== STEP 3: MENU PREVIEW & CONFIRM ===== */}
            {step === 3 && (
              <motion.div 
                key="step3"
                className="menu-confirm-section"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
              >
                <h2 className="step-title"><Utensils size={22} /> Pre-Order from Menu</h2>
                <p className="step-desc">Select dishes you'd like to pre-order (optional)</p>

                <div className="menu-highlight-grid">
                  {MENU_HIGHLIGHTS.map((item, i) => {
                    const isSelected = selectedMenuItems.find(m => m.name === item.name);
                    return (
                      <motion.div 
                        key={i}
                        className={`menu-highlight-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => toggleMenuItem(item)}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <div className="mh-image">
                          <img src={item.img} alt={item.name} />
                          {isSelected && (
                            <div className="mh-check">
                              <CheckCircle2 size={20} />
                            </div>
                          )}
                        </div>
                        <div className="mh-info">
                          <span className="mh-name">{item.name}</span>
                          <span className="mh-price">{item.price}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Booking Summary */}
                <div className="booking-summary">
                  <h3>📋 Booking Summary</h3>
                  <div className="summary-grid">
                    <div className="summary-item">
                      <span className="summary-label">Name</span>
                      <span className="summary-value">{bookingDetails.name}</span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Email</span>
                      <span className="summary-value">{bookingDetails.email}</span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Phone</span>
                      <span className="summary-value">{bookingDetails.phone}</span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Date</span>
                      <span className="summary-value">{formatDate(bookingDetails.date)}</span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Time</span>
                      <span className="summary-value">{bookingDetails.time}</span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Guests</span>
                      <span className="summary-value">{bookingDetails.guests} Person{bookingDetails.guests > 1 ? 's' : ''}</span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Table</span>
                      <span className="summary-value">{selectedTable?.name} (#{selectedTable?.id}, Seats {selectedTable?.seats})</span>
                    </div>
                    {selectedMenuItems.length > 0 && (
                      <div className="summary-item full-width">
                        <span className="summary-label">Pre-orders</span>
                        <span className="summary-value">{selectedMenuItems.map(m => m.name).join(', ')}</span>
                      </div>
                    )}
                    {bookingDetails.specialRequest && (
                      <div className="summary-item full-width">
                        <span className="summary-label">Special Request</span>
                        <span className="summary-value">{bookingDetails.specialRequest}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="booking-actions">
                  <button className="btn-secondary" onClick={() => setStep(2)}>
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button className="btn-primary" onClick={handleConfirmBooking}>
                    <CheckCircle2 size={18} /> Confirm Reservation
                  </button>
                </div>
              </motion.div>
            )}

            {/* ===== STEP 4: SUCCESS ===== */}
            {step === 4 && (
              <motion.div 
                key="step4"
                className="booking-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <motion.div 
                  className="success-icon-wrap"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                >
                  <CheckCircle2 size={72} color="var(--success)" />
                </motion.div>
                <h2>Reservation Confirmed! 🎉</h2>
                <p>Your table has been successfully reserved. A confirmation has been sent to <strong>{bookingDetails.email}</strong></p>
                
                <div className="receipt glass-panel">
                  <div className="receipt-header">
                    <h3>🧾 Reservation Receipt</h3>
                    <span className="receipt-id">{confirmationData?.id || 'N/A'}</span>
                  </div>
                  <div className="receipt-row">
                    <span>👤 Guest</span> <strong>{bookingDetails.name}</strong>
                  </div>
                  <div className="receipt-row">
                    <span>📧 Email</span> <strong>{bookingDetails.email}</strong>
                  </div>
                  <div className="receipt-row">
                    <span>📱 Phone</span> <strong>{bookingDetails.phone}</strong>
                  </div>
                  <div className="receipt-row">
                    <span>📅 Date</span> <strong>{formatDate(bookingDetails.date)}</strong>
                  </div>
                  <div className="receipt-row">
                    <span>⏰ Time</span> <strong>{bookingDetails.time}</strong>
                  </div>
                  <div className="receipt-row">
                    <span>👥 Guests</span> <strong>{bookingDetails.guests} People</strong>
                  </div>
                  <div className="receipt-row">
                    <span>🪑 Table</span> <strong>{selectedTable?.name} (#{selectedTable?.id}, Seats {selectedTable?.seats})</strong>
                  </div>
                  {selectedMenuItems.length > 0 && (
                    <div className="receipt-row">
                      <span>🍽️ Pre-order</span> <strong>{selectedMenuItems.map(m => `${m.name} (${m.price})`).join(', ')}</strong>
                    </div>
                  )}
                  {bookingDetails.specialRequest && (
                    <div className="receipt-row">
                      <span>💬 Request</span> <strong>{bookingDetails.specialRequest}</strong>
                    </div>
                  )}
                </div>
                
                <div className="success-actions">
                  <button className="btn-primary" onClick={() => navigate('/my-reservations')}>
                    <ClipboardList size={18} /> View My Reservations
                  </button>
                  <button className="btn-secondary" onClick={handleReset}>
                    Book Another Table
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default TableBooking;
