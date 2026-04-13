import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, CalendarDays, Clock, Users, MapPin, Utensils, ChevronDown, ChevronUp, XCircle, CheckCircle2, MessageSquare, Mail, Phone, User, Plus } from 'lucide-react';
import { useReservations } from '../context/ReservationContext';
import './MyReservations.css';

const MyReservations = () => {
  const { reservations, cancelReservation } = useReservations();
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const formatCreatedAt = (isoStr) => {
    const date = new Date(isoStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + 
           ' at ' + date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="page-wrapper reservations-page">
      <div className="container">
        
        <div className="reservations-header text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1><ClipboardList size={32} style={{verticalAlign: 'middle', marginRight: 12, color: 'var(--accent-primary)'}} /> My <span className="gradient-text">Reservations</span></h1>
            <p>View all your table bookings, pre-ordered menus, and reservation details</p>
          </motion.div>
        </div>

        {reservations.length === 0 ? (
          <motion.div 
            className="empty-state glass-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="empty-icon">
              <CalendarDays size={56} color="var(--accent-primary)" />
            </div>
            <h2>No Reservations Yet</h2>
            <p>You haven't made any table reservations. Book your first table to get started!</p>
            <Link to="/book-table" className="btn-primary" style={{marginTop: 'var(--spacing-4)'}}>
              <Plus size={18} /> Book Your First Table
            </Link>
          </motion.div>
        ) : (
          <div className="reservations-list">
            <div className="reservations-count">
              <span>{reservations.length} Reservation{reservations.length > 1 ? 's' : ''}</span>
            </div>

            <AnimatePresence>
              {reservations.map((reservation, index) => {
                const isExpanded = expandedId === reservation.id;
                const isCancelled = reservation.status === 'Cancelled';

                return (
                  <motion.div
                    key={reservation.id}
                    className={`reservation-card glass-panel ${isCancelled ? 'cancelled' : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    layout
                  >
                    {/* Card Header - Always Visible */}
                    <div className="res-card-header" onClick={() => toggleExpand(reservation.id)}>
                      <div className="res-card-main">
                        <div className="res-status-badge-wrap">
                          <span className={`res-status ${reservation.status.toLowerCase()}`}>
                            {reservation.status === 'Confirmed' ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                            {reservation.status}
                          </span>
                          <span className="res-id">{reservation.id}</span>
                        </div>
                        
                        <div className="res-quick-info">
                          <div className="res-info-chip">
                            <CalendarDays size={14} />
                            <span>{formatDate(reservation.date)}</span>
                          </div>
                          <div className="res-info-chip">
                            <Clock size={14} />
                            <span>{reservation.time}</span>
                          </div>
                          <div className="res-info-chip">
                            <Users size={14} />
                            <span>{reservation.guests} Guest{reservation.guests > 1 ? 's' : ''}</span>
                          </div>
                          <div className="res-info-chip">
                            <MapPin size={14} />
                            <span>{reservation.table?.name}</span>
                          </div>
                        </div>
                      </div>
                      
                      <button className="expand-btn">
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </button>
                    </div>

                    {/* Expanded Details */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          className="res-card-details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="res-detail-grid">
                            {/* Personal Information */}
                            <div className="detail-section">
                              <h4><User size={16} /> Personal Information</h4>
                              <div className="detail-rows">
                                <div className="detail-row">
                                  <span className="detail-label">Full Name</span>
                                  <span className="detail-value">{reservation.name}</span>
                                </div>
                                <div className="detail-row">
                                  <span className="detail-label">Email</span>
                                  <span className="detail-value">{reservation.email}</span>
                                </div>
                                <div className="detail-row">
                                  <span className="detail-label">Phone</span>
                                  <span className="detail-value">{reservation.phone}</span>
                                </div>
                              </div>
                            </div>

                            {/* Booking Details */}
                            <div className="detail-section">
                              <h4><CalendarDays size={16} /> Booking Details</h4>
                              <div className="detail-rows">
                                <div className="detail-row">
                                  <span className="detail-label">Date</span>
                                  <span className="detail-value">{formatDate(reservation.date)}</span>
                                </div>
                                <div className="detail-row">
                                  <span className="detail-label">Time</span>
                                  <span className="detail-value">{reservation.time}</span>
                                </div>
                                <div className="detail-row">
                                  <span className="detail-label">Guests</span>
                                  <span className="detail-value">{reservation.guests} Person{reservation.guests > 1 ? 's' : ''}</span>
                                </div>
                                <div className="detail-row">
                                  <span className="detail-label">Table</span>
                                  <span className="detail-value">{reservation.table?.name} (#{reservation.table?.id}, Seats {reservation.table?.seats})</span>
                                </div>
                                <div className="detail-row">
                                  <span className="detail-label">Booked On</span>
                                  <span className="detail-value">{formatCreatedAt(reservation.createdAt)}</span>
                                </div>
                              </div>
                            </div>

                            {/* Pre-ordered Menu */}
                            {reservation.menuItems && reservation.menuItems.length > 0 && (
                              <div className="detail-section full-width">
                                <h4><Utensils size={16} /> Pre-Ordered Menu</h4>
                                <div className="preorder-items">
                                  {reservation.menuItems.map((item, i) => (
                                    <div key={i} className="preorder-item">
                                      <img src={item.img} alt={item.name} className="preorder-img" />
                                      <div className="preorder-info">
                                        <span className="preorder-name">{item.name}</span>
                                        <span className="preorder-price">{item.price}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Special Request */}
                            {reservation.specialRequest && (
                              <div className="detail-section full-width">
                                <h4><MessageSquare size={16} /> Special Request</h4>
                                <p className="special-request-text">{reservation.specialRequest}</p>
                              </div>
                            )}
                          </div>

                          {/* Actions */}
                          {!isCancelled && (
                            <div className="res-card-actions">
                              <button 
                                className="cancel-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (window.confirm('Are you sure you want to cancel this reservation?')) {
                                    cancelReservation(reservation.id);
                                  }
                                }}
                              >
                                <XCircle size={16} /> Cancel Reservation
                              </button>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            <div className="book-more-cta">
              <Link to="/book-table" className="btn-primary">
                <Plus size={18} /> Book Another Table
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReservations;
