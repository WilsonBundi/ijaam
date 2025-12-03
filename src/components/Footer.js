import React from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const openWhatsApp = () => {
    window.open('https://wa.me/923284192827', '_blank');
  };

  const openFacebook = () => {
    window.open('https://www.facebook.com/share/1D4fQbn5Bt/', '_blank');
  };

  const openInstagram = () => {
    window.open('https://www.instagram.com/aljaamiquraninstitute?igsh=Mnkyc2p4YTQ3dzJ0', '_blank');
  };

  const openYouTube = () => {
    window.open('https://www.youtube.com/@AlJaamiOnlineQuranacdmy', '_blank');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Al Jaami Global Quran Institute</h3>
          <p>Your trusted online platform for complete and authentic Islamic education.</p>
          <div className="social-links">
            <button onClick={openWhatsApp} className="social-btn whatsapp-btn" aria-label="WhatsApp">
              <FaWhatsapp />
            </button>
            <button onClick={openFacebook} className="social-btn facebook-btn" aria-label="Facebook">
              <FaFacebook />
            </button>
            <button onClick={openInstagram} className="social-btn instagram-btn" aria-label="Instagram">
              <FaInstagram />
            </button>
            <button onClick={openYouTube} className="social-btn youtube-btn" aria-label="YouTube">
              <FaYoutube />
            </button>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Courses</h4>
          <ul>
            <li>Quran Reading</li>
            <li>Hifz-ul-Quran</li>
            <li>Tafseer & Translation</li>
            <li>Hadith Studies</li>
            <li>Salah Training</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <ul>
            <li>📱 WhatsApp: +923284192827</li>
            <li>📧 Email: info@aljaami.com</li>
            <li>🌐 Online Classes Available</li>
            <li>👥 Separate Classes for Males & Females</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Al Jaami Global Quran Institute. All rights reserved.</p>
      </div>
    </footer>
  );
}

