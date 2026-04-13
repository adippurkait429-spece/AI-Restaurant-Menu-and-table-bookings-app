import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChefHat, Home, Menu, CalendarDays, LayoutDashboard, ClipboardList } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <ChefHat size={28} color="var(--accent-primary)" />
          <span>Dine<span style={{color: 'var(--accent-primary)'}}>AI</span></span>
        </Link>
        
        <div className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            <span style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <Home size={18} /> Home
            </span>
          </Link>
          <Link to="/menu-generator" className={`nav-link ${isActive('/menu-generator')}`}>
            <span style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <Menu size={18} /> Menu AI
            </span>
          </Link>
          <Link to="/book-table" className={`nav-link ${isActive('/book-table')}`}>
            <span style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <CalendarDays size={18} /> Book Table
            </span>
          </Link>
          <Link to="/my-reservations" className={`nav-link ${isActive('/my-reservations')}`}>
            <span style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <ClipboardList size={18} /> My Bookings
            </span>
          </Link>
          <Link to="/admin" className={`nav-link ${isActive('/admin')}`}>
            <span style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <LayoutDashboard size={18} /> Admin
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
