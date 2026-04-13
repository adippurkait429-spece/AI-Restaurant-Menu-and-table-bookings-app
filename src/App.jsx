import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ReservationProvider } from './context/ReservationContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MenuGenerator from './pages/MenuGenerator';
import TableBooking from './pages/TableBooking';
import MyReservations from './pages/MyReservations';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
  return (
    <ReservationProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu-generator" element={<MenuGenerator />} />
              <Route path="/book-table" element={<TableBooking />} />
              <Route path="/my-reservations" element={<MyReservations />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ReservationProvider>
  );
}

export default App;
