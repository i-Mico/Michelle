import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-container">
        {/* Mobile Menu Button */}
        <button className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </button>

        <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Journal</Link>
        </nav>

        <div className="logo">
          <Link to="/">MICHELLE</Link>
        </div>

        <div className="header-actions">
           <Link to="/login">Login</Link>
           <Link to="/cart">Cart (0)</Link> 
        </div>
      </div>
    </header>
  );
}