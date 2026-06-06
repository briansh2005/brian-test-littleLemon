import { useState } from 'react';
import logoImg from '../assets/Logo.svg';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }} onClick={closeMenu}>
          <img src={logoImg} alt="Little Lemon Logo" className="logo-icon-desktop" />
        </Link>

        {/* Mobile Menu Toggle Button */}
        <button
          className={`menu-toggle-btn ${isOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation Links List */}
        <ul className={`navbar-links ${isOpen ? 'mobile-open' : ''}`}>
          <li>
            <NavLink to="/" onClick={closeMenu} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/menu" onClick={closeMenu} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Menu
            </NavLink>
          </li>
          <li>
            <NavLink to="/bookingPage" onClick={closeMenu} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Reservations
            </NavLink>
          </li>
          <li>
            <NavLink to="/order" onClick={closeMenu} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Order Online
            </NavLink>
          </li>
          <li>
            <NavLink to="/login" onClick={closeMenu} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Login
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}