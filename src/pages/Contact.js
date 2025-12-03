import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaWhatsapp, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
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
    <div className="contact-page">
      <Navbar />
      
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with Al Jaami Global Quran Institute</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card whatsapp">
              <div className="contact-icon whatsapp-icon">
                <FaWhatsapp />
              </div>
              <h3>WhatsApp</h3>
              <p>+923284192827</p>
              <button onClick={openWhatsApp} className="contact-btn">
                Open WhatsApp
              </button>
            </div>

            <div className="contact-card facebook">
              <div className="contact-icon facebook-icon">
                <FaFacebook />
              </div>
              <h3>Facebook</h3>
              <p>Al Jaami Global Quran Institute</p>
              <button onClick={openFacebook} className="contact-btn">
                Visit Facebook
              </button>
            </div>

            <div className="contact-card instagram">
              <div className="contact-icon instagram-icon">
                <FaInstagram />
              </div>
              <h3>Instagram</h3>
              <p>@aljaamiquraninstitute</p>
              <button onClick={openInstagram} className="contact-btn">
                Visit Instagram
              </button>
            </div>

            <div className="contact-card youtube">
              <div className="contact-icon youtube-icon">
                <FaYoutube />
              </div>
              <h3>YouTube</h3>
              <p>Al Jaami Online Quran Academy</p>
              <button onClick={openYouTube} className="contact-btn">
                Visit YouTube
              </button>
            </div>
          </div>

          <div className="contact-info">
            <h2>Enrollment Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">📱 WhatsApp:</span>
                <span className="info-value">+923284192827</span>
              </div>
              <div className="info-item">
                <span className="info-label">🌐 Classes:</span>
                <span className="info-value">Online Classes Available</span>
              </div>
              <div className="info-item">
                <span className="info-label">👥 Gender:</span>
                <span className="info-value">Separate Classes for Males & Females</span>
              </div>
              <div className="info-item">
                <span className="info-label">⏰ Availability:</span>
                <span className="info-value">24/7 Online Support</span>
              </div>
            </div>
          </div>

          <div className="cta-box">
            <h2>Ready to Start Learning?</h2>
            <p>Contact us via WhatsApp to enroll in our courses and begin your Islamic education journey</p>
            <button onClick={openWhatsApp} className="btn-primary large">
              📱 Contact Us on WhatsApp
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

