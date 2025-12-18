import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
   
const Navbar = ({ userName, userEmail, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  

  return (
    <nav className="navbar">
      <div className="nav-inner">
        {/* Left: Brand */}
        <div className="nav-brand">
          <img src="/images/main_logo.jpg" alt="LifeCare Plus Logo" className="nav-logo-image" />
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            LifeCare<span>Plus</span>
          </Link>
        </div>

        {/* Middle: Navigation Links */}
        <button 
          className="nav-menu-button" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link 
            to="/appointments" 
            className={`nav-link ${isActive('/appointments') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Appointments
          </Link>
          {userEmail === 'ajeeajmeer76@gmail.com' && (
            <Link 
              to="/dashboard" 
              className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Dashboard
            </Link>
          )}
          {userEmail === 'ajeeajmeer76@gmail.com' && (
            <Link 
              to="/reports" 
              className={`nav-link ${isActive('/reports') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Reports
            </Link>
          )}
          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
          <Link 
            to="/testimonials" 
            className={`nav-link ${isActive('/testimonials') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Testimonials
          </Link>
        </div>

        {/* Right: Logo Symbol + User Profile */}
        <div className="nav-right">
          
          {userName && (
            <div className="user-profile-wrapper">
              <div className="user-profile">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 5C13.66 5 15 6.34 15 8C15 9.66 13.66 11 12 11C10.34 11 9 9.66 9 8C9 6.34 10.34 5 12 5ZM12 19.2C9.5 19.2 7.29 17.92 6 15.98C6.03 13.99 10 12.9 12 12.9C13.99 12.9 17.97 13.99 18 15.98C16.71 17.92 14.5 19.2 12 19.2Z"/>
                </svg>
                <span>{userName}</span>
              </div>
              <button className="logout-button" onClick={onLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;