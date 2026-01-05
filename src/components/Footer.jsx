import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        
        {/* BRAND SECTION */}
        <div className="footer-brand">
          <Link to="/" className="brand-logo">MICHELLE</Link>
          <p className="brand-tagline">
            Timeless elegance meets contemporary design.
            Curated for the modern individual.
          </p>
          <div className="social-links">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">Pinterest</a>
          </div>
        </div>

        {/* LINKS SECTION */}
        <div className="footer-links">
          
          <div className="footer-column">
            <h4>Shop</h4>
            <Link to="/shop">All Products</Link>
            <Link to="/shop">New Arrivals</Link>
            <Link to="/shop">Accessories</Link>
            <Link to="/shop">Sale</Link>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/blog">Journal</Link>
            <Link to="/about">Sustainability</Link>
            <Link to="/about">Careers</Link>
          </div>

          <div className="footer-column">
            <h4>Customer Care</h4>
            <Link to="/login">My Account</Link>
            <Link to="/about">Shipping & Returns</Link>
            <Link to="/about">FAQ</Link>
            <Link to="/about">Contact Us</Link>
          </div>

        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} MICHELLE. All rights reserved.</p>
      </div>
    </footer>
  );
}