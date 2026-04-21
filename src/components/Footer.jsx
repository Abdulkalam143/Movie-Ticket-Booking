import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Profile</h4>
            <ul>
              <li><Link to="/profile">My Bookings</Link></li>
              <li><Link to="/profile">My Profile</Link></li>
              <li><Link to="/">Rewards</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>General</h4>
            <ul>
              <li><Link to="/">About Us</Link></li>
              <li><Link to="/">Contact Us</Link></li>
              <li><Link to="/">FAQs</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><Link to="/">Terms of Service</Link></li>
              <li><Link to="/">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} CinePass. All rights reserved. Created for demonstration.</p>
        </div>
      </div>
    </footer>
  );
}
