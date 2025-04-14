import React from "react";
import '../Style/Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>Welcome to Your Dream Stay</h1>
          <p>Find the perfect hotel for your next trip</p>
          <Link to="/hotel" className="btn">Explore Hotels</Link>
        </div>
      </header>

      {/* Features Section */}
      <section className="features">
        <div className="feature">
          <img src='Hero_Hotel_img.jpg' alt="Luxury Hotels" />
          <h3>Luxury Hotels</h3>
          <p>Experience world-class luxury with top-rated accommodations.</p>
        </div>
        <div className="feature">
          <img src="off_img.png" alt="Best Deals" />
          <h3>Best Deals</h3>
          <p>Get exclusive offers and discounts on your favorite hotels.</p>
        </div>
        <div className="feature">
          <img src="twf7.png" alt="24/7 Support" />
          <h3>24/7 Support</h3>
          <p>Our team is available round the clock to assist you.</p>
        </div>
      </section>

      {/* Popular Hotels Section */}
      <section className="hotel-list">
        <h2>Popular Hotels</h2>
        <div className="hotel-grid">
          <div className="hotel-card">
            <img src="May_FAIR.jpg" alt="Hotel 1"/>
            <h3>Taj Palace</h3>
            <p>⭐⭐⭐⭐⭐</p>
            <Link to="/hotel/1" className="btn">View Details</Link>
          </div>
          <div className="hotel-card">
            <img src="May_FAIR.jpg" alt="Hotel 2" />
            <h3>Ocean View Resort</h3>
            <p>⭐⭐⭐⭐</p>
            <Link to="/hotel/2" className="btn">View Details</Link>
          </div>
          <div className="hotel-card">
            <img src="Oberoi_Hotel.jpg" alt="Hotel 3" />
            <h3>Mountain Escape</h3>
            <p>⭐⭐⭐⭐</p>
            <Link to="/hotel/3" className="btn">View Details</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
