import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h5 className="footer-title">LUCT Reporting System</h5>
          <p className="footer-description">
            Faculty of Information Communication Technology
          </p>
          <p className="footer-info">
            Streamlining academic reporting and management
          </p>
        </div>
        
        <div className="footer-section">
          <h6 className="footer-subtitle">Quick Links</h6>
          <ul className="footer-links">
            <li><a href="/dashboard">Dashboard</a></li>
            <li><a href="/reports">Reports</a></li>
            <li><a href="/help">Help Center</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h6 className="footer-subtitle">Support</h6>
          <ul className="footer-links">
            <li><a href="/documentation">Documentation</a></li>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Service</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h6 className="footer-subtitle">Contact Info</h6>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <span>support@luct.edu</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🏢</span>
              <span>Faculty of ICT Building</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-copyright">
          © {currentYear} LUCT Reporting System. All rights reserved.
        </div>
        <div className="footer-version">
          Version 2.1.0
        </div>
      </div>
    </footer>
  );
};

export default Footer;