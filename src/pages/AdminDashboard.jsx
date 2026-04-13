import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Calendar, TrendingUp, Settings, Activity, ChefHat } from 'lucide-react';
import './AdminDashboard.css';

const MOCK_RESERVATIONS = [
  { id: '1001', name: 'John Doe', time: '19:00', guests: 2, status: 'Confirmed', table: 3, email: 'john@email.com' },
  { id: '1002', name: 'Sarah Smith', time: '19:30', guests: 4, status: 'Pending', table: 8, email: 'sarah@email.com' },
  { id: '1003', name: 'Mike Ross', time: '20:00', guests: 2, status: 'Confirmed', table: 1, email: 'mike@email.com' },
  { id: '1004', name: 'Emily Chen', time: '20:30', guests: 6, status: 'Confirmed', table: 10, email: 'emily@email.com' },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="page-wrapper admin-page">
      <div className="admin-container">
        
        {/* Sidebar */}
        <aside className="admin-sidebar glass-panel">
          <div className="admin-profile">
            <div className="avatar">
              <ChefHat size={22} />
            </div>
            <div>
              <h3>Adip Purkait</h3>
              <p className="role">Restaurant Owner</p>
            </div>
          </div>
          
          <nav className="admin-nav">
            <button 
              className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <LayoutDashboard size={18} /> Overview
            </button>
            <button 
              className={`nav-btn ${activeTab === 'reservations' ? 'active' : ''}`}
              onClick={() => setActiveTab('reservations')}
            >
              <Calendar size={18} /> Reservations
            </button>
            <button 
              className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              <TrendingUp size={18} /> Analytics
            </button>
            <button 
              className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <Settings size={18} /> Settings
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          
          {activeTab === 'overview' && (
            <motion.div 
              className="dashboard-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="stats-grid">
                <div className="stat-card glass-panel">
                  <div className="stat-icon" style={{background: 'rgba(249,115,22,0.1)', color: 'var(--accent-primary)'}}>
                    <Users size={24} />
                  </div>
                  <div className="stat-info">
                    <p>Total Guests Today</p>
                    <h3>124</h3>
                  </div>
                </div>
                <div className="stat-card glass-panel">
                  <div className="stat-icon" style={{background: 'rgba(251,146,60,0.1)', color: 'var(--accent-secondary)'}}>
                    <Calendar size={24} />
                  </div>
                  <div className="stat-info">
                    <p>Active Reservations</p>
                    <h3>28</h3>
                  </div>
                </div>
                <div className="stat-card glass-panel">
                  <div className="stat-icon" style={{background: 'rgba(34,197,94,0.1)', color: 'var(--success)'}}>
                    <Activity size={24} />
                  </div>
                  <div className="stat-info">
                    <p>Available Tables</p>
                    <h3>12/30</h3>
                  </div>
                </div>
              </div>

              <div className="recent-reservations glass-panel">
                <div className="flex-between">
                  <h2>Recent Reservations</h2>
                  <button className="btn-secondary" onClick={() => setActiveTab('reservations')}>View All</button>
                </div>
                
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Time</th>
                        <th>Table</th>
                        <th>Guests</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_RESERVATIONS.map(res => (
                        <tr key={res.id}>
                          <td>#{res.id}</td>
                          <td><strong>{res.name}</strong></td>
                          <td>{res.time}</td>
                          <td>{res.table}</td>
                          <td>{res.guests}</td>
                          <td>
                            <span className={`status-badge ${res.status.toLowerCase()}`}>
                              {res.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div 
              className="analytics-content glass-panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h2>Analytics & Insights</h2>
              <p>Visualize peak hours and popular menu items.</p>
              
              <div className="mock-chart">
                <div className="chart-bars">
                  {[40, 60, 30, 80, 100, 70, 50].map((h, i) => (
                    <div key={i} className="bar-wrapper">
                      <div className="bar" style={{ height: `${h}%` }}></div>
                      <span>{17 + i}:00</span>
                    </div>
                  ))}
                </div>
                <p className="text-center mt-4">Peak Dining Hours - Today</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'reservations' && (
            <motion.div 
              className="glass-panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h2>All Reservations</h2>
              <div className="table-responsive" style={{marginTop: 'var(--spacing-4)'}}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Time</th>
                      <th>Table</th>
                      <th>Guests</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_RESERVATIONS.map(res => (
                      <tr key={res.id}>
                        <td>#{res.id}</td>
                        <td><strong>{res.name}</strong></td>
                        <td>{res.email}</td>
                        <td>{res.time}</td>
                        <td>{res.table}</td>
                        <td>{res.guests}</td>
                        <td>
                          <span className={`status-badge ${res.status.toLowerCase()}`}>
                            {res.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <div className="glass-panel text-center py-10">
              <h2>Restaurant Settings</h2>
              <p style={{color: 'var(--text-secondary)'}}>Manage opening hours, slot durations, and AI parameters.</p>
            </div>
          )}
          
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
