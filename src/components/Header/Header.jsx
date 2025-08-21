import React, { useState } from 'react';
import './Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <a href="#home" className="logo-wrapper">
          <img src="/prince-logo.png" alt="Prince Forex Academy Logo" className="logo-icon" />
          <div className="logo-text">
            <span className="logo-main">PRINCE</span>
            <span className="logo-sub">FOREX ACADEMY</span>
          </div>
        </a>

        {/* Hamburger Menu Icon */}
        <div className="menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className={isMenuOpen ? 'bar rotate1' : 'bar'}></span>
          <span className={isMenuOpen ? 'bar fade' : 'bar'}></span>
          <span className={isMenuOpen ? 'bar rotate2' : 'bar'}></span>
        </div>

        {/* Navigation */}
        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <a href="#home" className="nav-item" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" className="nav-item" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#contact" className="nav-item" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
