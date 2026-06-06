import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">

        {/* Column 1: Small Decorative Text Logo */}
        <div className="footer-column footer-logo-block">
          <span className="logo-text-footer">Little<br />Lemon</span>
        </div>
         {/* Column 2: Structural Navigation Links */}
        <div className="footer-column">
          <h4 className="category-title footer-title">Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/bookingPage">Reservations</Link></li>
            <li><Link to="/order">Order Online</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>
        {/* Column 3: Contact Schema */}
        <div className="footer-column">
          <h4 className="category-title footer-title">Contact</h4>
          <p className="paragraph-text footer-text">
            123 Chicago Ave,<br />
            Chicago, IL 60611
          </p>
          <p className="paragraph-text footer-text">
            (312) 555-0190
          </p>
          <p className="paragraph-text footer-text">
            info@littlelemon.com
          </p>
        </div>
        {/* Column 4: Operational Social Media Handles */}
        <div className="footer-column">
          <h4 className="category-title footer-title">Social Media</h4>
          <ul className="footer-links">
            <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a></li>
          </ul>
        </div>
       </div>
    </footer>
  );
}