import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Courses.css';

export default function Courses() {
  const [searchParams] = useSearchParams();
  const filterType = searchParams.get('filter'); // 'premium' or null
  
  const openWhatsApp = () => {
    window.open('https://wa.me/923284192827', '_blank');
  };

  const courses = [
    {
      category: "Quran Courses",
      icon: "📖",
      items: [
        "Basic Quran Reading (Nazra) with Tajweed",
        "Hifz-ul-Quran (Memorization)",
        "Translation & Tafseer of the Quran"
      ]
    },
    {
      category: "Hadith Studies",
      icon: "📘",
      items: [
        "40 Hadith with explanation",
        "Selected Hadith Courses",
        "Living life in light of the Sunnah"
      ]
    },
    {
      category: "Worship & Prayer",
      icon: "🕌",
      items: [
        "Complete Salah (Prayer) Training",
        "Janazah (Funeral) Prayer Course",
        "Daily Supplications (Duas)"
      ]
    },
    {
      category: "Fiqh & Social Guidance",
      icon: "⚖",
      items: [
        "Islamic Business Ethics & Solutions",
        "Marriage & Divorce Matters",
        "Islamic Lifestyle Guidance"
      ]
    },
    {
      category: "Professional Training",
      icon: "💼",
      items: [
        "How to Start Your Own Online Quran Academy",
        "How to Create Mobile App & Website",
        "How to Run Professional Ads & Build Pages"
      ],
      highlight: true
    }
  ];

  return (
    <div className="courses-page">
      <Navbar />
      
      <section className="courses-hero">
        <div className="container">
          <h1>{filterType === 'premium' ? 'Premium Courses' : 'Our Courses'}</h1>
          <p>{filterType === 'premium' ? 'Advanced Islamic education courses' : 'Comprehensive Islamic education for all levels'}</p>
        </div>
      </section>

      <section className="courses-content">
        <div className="container">
          {filterType === 'premium' && (
            <div className="filter-info">
              <p>Showing Premium/Advanced Courses only</p>
              <Link to="/courses" className="clear-filter">View All Courses</Link>
            </div>
          )}
          {courses
            .filter(course => filterType === 'premium' ? course.highlight : true)
            .map((course, index) => (
            <div key={index} className={`course-section ${course.highlight ? 'highlight' : ''}`}>
              <h2>
                <span className="course-icon">{course.icon}</span>
                {course.category}
              </h2>
              {course.highlight && (
                <div className="premium-price-badge">
                  <span className="price-label">Premium Course Price:</span>
                  <span className="price-value">$25 USD</span>
                </div>
              )}
              <div className="course-list">
                {course.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="course-item">
                    <span className="check-icon">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              {course.highlight && (
                <div className="course-action">
                  <button onClick={openWhatsApp} className="btn-enroll-premium">
                    💰 Enroll Now - $25 USD
                  </button>
                </div>
              )}
            </div>
          ))}

          <div className="enrollment-cta">
            <h3>Ready to Enroll?</h3>
            <p>Contact us via WhatsApp to get started with your Islamic education journey</p>
            <button onClick={openWhatsApp} className="btn-primary large">
              📱 Enroll via WhatsApp
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

