import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, Sparkles, CalendarDays, Utensils, Star, Clock, ArrowRight, Flame } from 'lucide-react';
import './Home.css';

const HERO_DISHES = [
  {
    name: 'Truffle Mushroom Risotto',
    desc: 'Creamy arborio rice with wild mushrooms & truffle oil',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80',
    price: '$24'
  },
  {
    name: 'Grilled Wagyu Steak',
    desc: 'Prime wagyu beef with roasted vegetables & herb butter',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80',
    price: '$45'
  },
  {
    name: 'Lobster Pasta',
    desc: 'Fresh lobster tossed in garlic butter & linguine',
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80',
    price: '$38'
  },
];

const POPULAR_DISHES = [
  {
    name: 'Bruschetta Romana',
    category: 'Starter',
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&q=80',
    price: '$9',
    rating: 4.8,
    time: '10 min'
  },
  {
    name: 'Spaghetti Carbonara',
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80',
    price: '$19',
    rating: 4.9,
    time: '20 min'
  },
  {
    name: 'Grilled Salmon',
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80',
    price: '$28',
    rating: 4.7,
    time: '25 min'
  },
  {
    name: 'Tiramisu Classico',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80',
    price: '$12',
    rating: 4.9,
    time: '5 min'
  },
];

const STATS = [
  { number: '500+', label: 'Dishes Created' },
  { number: '1200+', label: 'Happy Diners' },
  { number: '50+', label: 'Partner Restaurants' },
  { number: '4.9', label: 'Average Rating' },
];

const Home = () => {
  const [currentDish, setCurrentDish] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDish(prev => (prev + 1) % HERO_DISHES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-wrapper home-page">
      <div className="container">
        
        {/* ===== HERO SECTION ===== */}
        <header className="hero-section">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge-glass animate-fade-in">
              <Flame size={16} color="var(--accent-primary)" />
              <span>AI-Powered Restaurant Platform</span>
            </div>
            
            <h1 className="hero-title">
              Taste The <br/>
              <span className="gradient-text">Future of Dining</span>
            </h1>
            
            <p className="hero-subtitle">
              Create stunning AI-generated menus with mouth-watering dishes, 
              book tables instantly, and deliver an unforgettable restaurant experience.
            </p>
            
            <div className="hero-cta">
              <Link to="/menu-generator" className="btn-primary">
                <ChefHat size={20} /> Generate Smart Menu
              </Link>
              <Link to="/book-table" className="btn-secondary">
                <CalendarDays size={20} /> Reserve Table
              </Link>
            </div>

            {/* Stats Row */}
            <div className="hero-stats">
              {STATS.map((stat, i) => (
                <motion.div 
                  key={i} 
                  className="stat-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.15 }}
                >
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Animated Hero Dish Carousel */}
          <motion.div 
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="hero-dish-showcase">
              <div className="dish-glow"></div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDish}
                  className="hero-dish-card"
                  initial={{ opacity: 0, x: 60, rotateY: -15 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -60, rotateY: 15 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="hero-dish-image">
                    <img src={HERO_DISHES[currentDish].image} alt={HERO_DISHES[currentDish].name} />
                  </div>
                  <div className="hero-dish-info">
                    <span className="hero-dish-price">{HERO_DISHES[currentDish].price}</span>
                    <h3>{HERO_DISHES[currentDish].name}</h3>
                    <p>{HERO_DISHES[currentDish].desc}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
              
              {/* Dish Indicators */}
              <div className="dish-indicators">
                {HERO_DISHES.map((_, i) => (
                  <button 
                    key={i}
                    className={`indicator ${i === currentDish ? 'active' : ''}`}
                    onClick={() => setCurrentDish(i)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </header>

        {/* ===== POPULAR DISHES SECTION ===== */}
        <section className="dishes-section">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="section-badge">
              <Flame size={14} /> Trending Now
            </div>
            <h2>Our <span className="gradient-text">Popular Dishes</span></h2>
            <p>Curated selection of our most loved delicacies</p>
          </motion.div>

          <div className="dishes-grid">
            {POPULAR_DISHES.map((dish, i) => (
              <motion.div 
                key={i}
                className="dish-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="dish-card-image">
                  <img src={dish.image} alt={dish.name} />
                  <span className="dish-category">{dish.category}</span>
                </div>
                <div className="dish-card-content">
                  <h3>{dish.name}</h3>
                  <div className="dish-meta">
                    <span className="dish-rating"><Star size={14} /> {dish.rating}</span>
                    <span className="dish-time"><Clock size={14} /> {dish.time}</span>
                  </div>
                  <div className="dish-card-footer">
                    <span className="dish-price">{dish.price}</span>
                    <Link to="/menu-generator" className="dish-order-btn">
                      View Menu <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ===== FEATURES SECTION ===== */}
        <section className="features-section">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Why Choose <span className="gradient-text">DineAI?</span></h2>
            <p>Everything you need to run a world-class restaurant</p>
          </motion.div>

          <div className="features-grid">
            <motion.div 
              className="feature-card glass-panel"
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(249, 115, 22, 0.15)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="feature-icon">
                <Utensils size={28} />
              </div>
              <h3>AI Menu Generator</h3>
              <p>Generate mouth-watering dish names, descriptions, and dynamic prices with advanced AI. Export beautiful PDFs instantly.</p>
              <Link to="/menu-generator" className="feature-link">
                Try Now <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div 
              className="feature-card glass-panel"
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(249, 115, 22, 0.15)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="feature-icon">
                <CalendarDays size={28} />
              </div>
              <h3>Smart Booking</h3>
              <p>Real-time visual table booking system. Prevent double bookings and let customers secure their favorite spot effortlessly.</p>
              <Link to="/book-table" className="feature-link">
                Book Now <ArrowRight size={16} />
              </Link>
            </motion.div>
            
            <motion.div 
              className="feature-card glass-panel"
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(249, 115, 22, 0.15)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="feature-icon">
                <Sparkles size={28} />
              </div>
              <h3>Admin Dashboard</h3>
              <p>Complete control over your restaurant operations. Analytics, booking management, and menu updates in one place.</p>
              <Link to="/admin" className="feature-link">
                Explore <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ===== CTA BANNER ===== */}
        <motion.section 
          className="cta-banner glass-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h2>Ready to Transform Your Restaurant?</h2>
            <p>Join hundreds of restaurants already using DineAI to deliver extraordinary dining experiences.</p>
            <div className="cta-buttons">
              <Link to="/menu-generator" className="btn-primary">
                <Sparkles size={18} /> Get Started Free
              </Link>
              <Link to="/book-table" className="btn-secondary">
                <CalendarDays size={18} /> Reserve a Table
              </Link>
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Home;
