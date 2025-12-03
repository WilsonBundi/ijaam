import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <Navbar />
      
      <section className="about-hero">
        <div className="about-hero-background">
          <img src="/assets/IMG-20251201-WA0003.jpg" alt="Al Jaami Institute" className="about-hero-image" />
          <div className="about-hero-overlay"></div>
        </div>
        <div className="container">
          <h1>About Al Jaami Global Quran Institute</h1>
          <p className="subtitle">Your trusted online platform for complete and authentic Islamic education</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              Alhamdulillah! Al Jaami Institute is an international online center dedicated to teaching 
              the Quran and Sunnah in a comprehensive and reliable manner. We strive to provide authentic 
              Islamic education to students worldwide, making quality Quranic and Islamic learning 
              accessible to everyone.
            </p>
          </div>

          <div className="about-section">
            <h2>What We Offer</h2>
            <div className="offerings-grid">
              <div className="offering-card">
                <div className="offering-icon">📖</div>
                <h3>Quran Courses</h3>
                <p>Learn to read, memorize, and understand the Holy Quran with proper Tajweed</p>
              </div>
              <div className="offering-card">
                <div className="offering-icon">📘</div>
                <h3>Hadith Studies</h3>
                <p>Study authentic Hadiths and learn to live according to the Sunnah</p>
              </div>
              <div className="offering-card">
                <div className="offering-icon">🕌</div>
                <h3>Worship Training</h3>
                <p>Learn proper methods of Salah, Dua, and other acts of worship</p>
              </div>
              <div className="offering-card">
                <div className="offering-icon">⚖</div>
                <h3>Islamic Guidance</h3>
                <p>Get guidance on Islamic lifestyle, business ethics, and social matters</p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Why Choose Us?</h2>
            <div className="features-list">
              <div className="feature-item">
                <span className="feature-check">✅</span>
                <div>
                  <h3>Qualified Teachers</h3>
                  <p>Our instructors are experienced and certified Islamic scholars</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-check">💻</span>
                <div>
                  <h3>Modern Online System</h3>
                  <p>Organized and user-friendly online learning platform</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-check">👥</span>
                <div>
                  <h3>Separate Classes</h3>
                  <p>We provide separate classes for males and females</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-check">🌍</span>
                <div>
                  <h3>Global Reach</h3>
                  <p>Trusted by students from around the world</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-section highlight">
            <h2>Professional Training Program</h2>
            <p>
              In addition to our regular courses, we offer comprehensive training for those who want to 
              start their own online Quran academy. Our professional training program covers:
            </p>
            <ul>
              <li>Setting up your online Quran academy</li>
              <li>Creating mobile apps and websites</li>
              <li>Building professional social media pages</li>
              <li>Running effective online advertisements</li>
              <li>Student acquisition strategies</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

