import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaWhatsapp, FaCheckCircle, FaLaptop, FaUsers, FaGlobe, FaBook, FaGraduationCap, FaPray, FaBalanceScale, FaRocket, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import './Home.css';

export default function Home() {
  const openWhatsApp = () => {
    window.open('https://wa.me/923284192827', '_blank');
  };

  const advancedPremiumSections = [
    {
      id: 'aqeedah',
      title: '1. ADVANCED AQEEDAH Courses',
      bullets: [
        'Sharh al-Aqeedah al-Tahawiyyah – Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute',
        'Kitab al-Tawheed (commentaries) – multiple institutes',
        'Aqeedah al-Wasitiyyah – advanced commentary',
        'Aqeedah al-Hamawiyyah',
        'Aqeedah al-Tadmuriyyah',
        'Names & Attributes of Allah (detailed study)',
        'Advanced Ilm al-Kalam refutations (Al Jaami Global Quran Institute, Al Jaami Global Quran Institute)'
      ]
    },
    {
      id: 'fiqh',
      title: '📘 2. ADVANCED FIQH & USUL AL-FIQH',
      bullets: [
        'Fiqh (Any Madhhab streams available):',
        'Advanced Fiqh of Worship (Taharah, Salah, Zakat, Hajj)',
        'Fiqh al-Muamalat (Islamic contracts, business, trade)',
        'Fiqh al-Qadha (Islamic judiciary)',
        'Fiqh of Medical Ethics',
        'Fiqh of Contemporary Issues (AI, biotech, modern finance)',
        'Usul al-Fiqh (Most advanced):',
        'Ar-Risala (Imam Shafi’i)',
        'Al-Mustasfa (Al-Ghazali)',
        'Al-Luma\' (Al-Shashi)',
        'Jam’ al-Jawami’',
        'Tashil al-Usul',
        'Courses available at: Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute'
      ]
    },
    {
      id: 'hadith',
      title: '📘 3. ADVANCED HADITH',
      bullets: [
        'Courses include:',
        'Mustalah al-Hadith (classification of narrations)',
        'Ilal al-Hadith (hidden defects)',
        'Rijal (narrator biographies)',
        'Takhreej (tracing hadith chains)',
        'Study of: Sahih Bukhari, Sahih Muslim, Sunan',
        'Institutions: Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute'
      ]
    },
    {
      id: 'tafsir',
      title: '📘 4. ADVANCED TAFSIR & ULUM AL-QUR’AN',
      bullets: [
        'Courses:',
        'Tafsir of entire Qur’an (verse-by-verse)',
        'Maqasid Tafsir',
        'Balagha-based Tafsir',
        'Asbab al-Nuzul',
        'Qira’at specialization',
        'Best institutes: Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute'
      ]
    },
    {
      id: 'arabic',
      title: '📘 5. ADVANCED ARABIC (Scholarly Fluency Path)',
      bullets: [
        'Courses:',
        'Advanced Nahw (syntax)',
        'Sarf (morphology)',
        'Balagha (rhetoric)',
        'Arabic for Islamic texts',
        'Reading Classical Islamic books (turath)',
        'Institutes: Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute'
      ]
    },
    {
      id: 'history',
      title: '📘 6. ADVANCED ISLAMIC HISTORY & CIVILIZATION',
      bullets: [
        'Courses:',
        'Seerah with isnad analysis',
        'Islamic political history',
        'Golden Age Sciences',
        'Caliphate studies',
        'Andalusia',
        'Ottoman history (advanced reading of sources)',
        'Institutions: Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute'
      ]
    },
    {
      id: 'finance',
      title: '📘 7. ISLAMIC FINANCE / SHARIAH BANKING (Advanced)',
      bullets: [
        'Courses:',
        'AAOIFI Shariah Standards',
        'Fiqh al-Muamalat',
        'Islamic banking structuring',
        'Sukuk',
        'Islamic fintech',
        'Institutions: Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute'
      ]
    },
    {
      id: 'philosophy',
      title: '📘 8. ISLAMIC PHILOSOPHY, THOUGHT & APOLOGETICS',
      bullets: [
        'Kalam vs. Philosophy',
        'Islamic Ethics',
        'Modernity, Atheism, Secularism',
        'Islamic Political Thought',
        'Metaphysics in Islam',
        'Ibn Sina, Farabi, Ghazali, Ibn Rushd studies',
        'Institutions: Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute, Al Jaami Global Quran Institute'
      ]
    }
  ];

  const personalizationChecklist = [
    '✅ Free or paid',
    '✅ Sunni or Shi’a tradition',
    '✅ Your level of Arabic',
    '✅ Online only or physical institutions',
    '✅ Your interest (Fiqh, Hadith, Arabic, Aqeedah, Finance, Philosophy, etc.)',
    '✅ Short courses vs. degree programs',
    '✅ Your country (so I can include East African/ Kenyan programs if you want)'
  ];

  return (
    <div className="home-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <img src="/assets/IMG-20251201-WA0002.jpg" alt="Al Jaami Institute" className="hero-image" />
          <div className="hero-overlay"></div>
          <div className="hero-pattern"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span>🕌 Trusted Islamic Education</span>
          </div>
          <h1 className="hero-title">
            Al Jaami Global<br />
            <span className="title-highlight">Quran Institute</span>
          </h1>
          <p className="hero-subtitle">
            Your trusted online platform for complete and authentic Islamic education
          </p>
          <p className="hero-description">
            Alhamdulillah! Al Jaami Institute is an international online center dedicated to teaching 
            the Quran and Sunnah in a comprehensive and reliable manner.
          </p>
          <div className="hero-buttons">
            <button onClick={openWhatsApp} className="btn-primary btn-hero">
              <FaWhatsapp /> Enroll via WhatsApp
            </button>
            <Link to="/courses" className="btn-secondary btn-hero">
              Explore Courses
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Courses</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Students</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-indicator"></div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="gallery-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Gallery</span>
            <h2 className="section-title">Our Institute</h2>
            <p className="section-subtitle">Experience our modern learning environment</p>
          </div>
          <div className="image-gallery">
            <div className="gallery-item">
              <div className="gallery-overlay">
                <div className="gallery-social-links">
                  <span className="gallery-overlay-title">Follow Us</span>
                  <div className="social-icons-gallery">
                    <a href="https://wa.me/923284192827" target="_blank" rel="noopener noreferrer" className="gallery-social-icon whatsapp" aria-label="WhatsApp">
                      <FaWhatsapp />
                    </a>
                    <a href="https://www.facebook.com/share/1D4fQbn5Bt/" target="_blank" rel="noopener noreferrer" className="gallery-social-icon facebook" aria-label="Facebook">
                      <FaFacebook />
                    </a>
                    <a href="https://www.instagram.com/aljaamiquraninstitute?igsh=Mnkyc2p4YTQ3dzJ0" target="_blank" rel="noopener noreferrer" className="gallery-social-icon instagram" aria-label="Instagram">
                      <FaInstagram />
                    </a>
                    <a href="https://www.youtube.com/@AlJaamiOnlineQuranacdmy" target="_blank" rel="noopener noreferrer" className="gallery-social-icon youtube" aria-label="YouTube">
                      <FaYoutube />
                    </a>
                  </div>
                </div>
              </div>
              <img src="/assets/IMG-20251201-WA0003.jpg" alt="Al Jaami Institute" />
            </div>
            <div className="gallery-item">
              <div className="gallery-overlay">
                <div className="gallery-social-links">
                  <span className="gallery-overlay-title">Follow Us</span>
                  <div className="social-icons-gallery">
                    <a href="https://wa.me/923284192827" target="_blank" rel="noopener noreferrer" className="gallery-social-icon whatsapp" aria-label="WhatsApp">
                      <FaWhatsapp />
                    </a>
                    <a href="https://www.facebook.com/share/1D4fQbn5Bt/" target="_blank" rel="noopener noreferrer" className="gallery-social-icon facebook" aria-label="Facebook">
                      <FaFacebook />
                    </a>
                    <a href="https://www.instagram.com/aljaamiquraninstitute?igsh=Mnkyc2p4YTQ3dzJ0" target="_blank" rel="noopener noreferrer" className="gallery-social-icon instagram" aria-label="Instagram">
                      <FaInstagram />
                    </a>
                    <a href="https://www.youtube.com/@AlJaamiOnlineQuranacdmy" target="_blank" rel="noopener noreferrer" className="gallery-social-icon youtube" aria-label="YouTube">
                      <FaYoutube />
                    </a>
                  </div>
                </div>
              </div>
              <img src="/assets/IMG-20251201-WA0004.jpg" alt="Al Jaami Institute" />
            </div>
            <div className="gallery-item">
              <div className="gallery-overlay">
                <div className="gallery-social-links">
                  <span className="gallery-overlay-title">Follow Us</span>
                  <div className="social-icons-gallery">
                    <a href="https://wa.me/923284192827" target="_blank" rel="noopener noreferrer" className="gallery-social-icon whatsapp" aria-label="WhatsApp">
                      <FaWhatsapp />
                    </a>
                    <a href="https://www.facebook.com/share/1D4fQbn5Bt/" target="_blank" rel="noopener noreferrer" className="gallery-social-icon facebook" aria-label="Facebook">
                      <FaFacebook />
                    </a>
                    <a href="https://www.instagram.com/aljaamiquraninstitute?igsh=Mnkyc2p4YTQ3dzJ0" target="_blank" rel="noopener noreferrer" className="gallery-social-icon instagram" aria-label="Instagram">
                      <FaInstagram />
                    </a>
                    <a href="https://www.youtube.com/@AlJaamiOnlineQuranacdmy" target="_blank" rel="noopener noreferrer" className="gallery-social-icon youtube" aria-label="YouTube">
                      <FaYoutube />
                    </a>
                  </div>
                </div>
              </div>
              <img src="/assets/IMG-20251201-WA0005.jpg" alt="Al Jaami Institute" />
            </div>
            <div className="gallery-item">
              <div className="gallery-overlay">
                <div className="gallery-social-links">
                  <span className="gallery-overlay-title">Follow Us</span>
                  <div className="social-icons-gallery">
                    <a href="https://wa.me/923284192827" target="_blank" rel="noopener noreferrer" className="gallery-social-icon whatsapp" aria-label="WhatsApp">
                      <FaWhatsapp />
                    </a>
                    <a href="https://www.facebook.com/share/1D4fQbn5Bt/" target="_blank" rel="noopener noreferrer" className="gallery-social-icon facebook" aria-label="Facebook">
                      <FaFacebook />
                    </a>
                    <a href="https://www.instagram.com/aljaamiquraninstitute?igsh=Mnkyc2p4YTQ3dzJ0" target="_blank" rel="noopener noreferrer" className="gallery-social-icon instagram" aria-label="Instagram">
                      <FaInstagram />
                    </a>
                    <a href="https://www.youtube.com/@AlJaamiOnlineQuranacdmy" target="_blank" rel="noopener noreferrer" className="gallery-social-icon youtube" aria-label="YouTube">
                      <FaYoutube />
                    </a>
                  </div>
                </div>
              </div>
              <img src="/assets/IMG-20251201-WA0006.jpg" alt="Al Jaami Institute" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Why Choose Us</span>
            <h2 className="section-title">Excellence in Islamic Education</h2>
            <p className="section-subtitle">What makes us the preferred choice for students worldwide</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <FaCheckCircle className="feature-icon" />
              </div>
              <h3>Qualified Teachers</h3>
              <p>Experienced and certified Islamic scholars with years of teaching experience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <FaLaptop className="feature-icon" />
              </div>
              <h3>Modern System</h3>
              <p>Organized online learning platform with interactive tools and resources</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <FaUsers className="feature-icon" />
              </div>
              <h3>Separate Classes</h3>
              <p>Dedicated classes for males and females ensuring comfortable learning environment</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <FaGlobe className="feature-icon" />
              </div>
              <h3>Global Reach</h3>
              <p>Trusted by students from around the world with 24/7 accessibility</p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Overview */}
      <section className="courses-overview">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Courses</span>
            <h2 className="section-title">Comprehensive Islamic Education</h2>
            <p className="section-subtitle">From basics to advanced studies, we cover all aspects of Islamic knowledge</p>
          </div>
          
          <div className="courses-grid-modern">
            <div className="course-category-modern">
              <div className="category-icon">
                <FaBook />
              </div>
              <h3>Quran Courses</h3>
              <ul>
                <li><FaCheckCircle /> Basic Quran Reading (Nazra) with Tajweed</li>
                <li><FaCheckCircle /> Hifz-ul-Quran (Memorization)</li>
                <li><FaCheckCircle /> Translation & Tafseer of the Quran</li>
                <li><FaCheckCircle /> Quranic Arabic for Beginners</li>
                <li><FaCheckCircle /> Rules of Tajweed (Complete)</li>
              </ul>
            </div>

            <div className="course-category-modern">
              <div className="category-icon">
                <FaGraduationCap />
              </div>
              <h3>Hadith Studies</h3>
              <ul>
                <li><FaCheckCircle /> 40 Hadith with explanation</li>
                <li><FaCheckCircle /> Selected Hadith Courses</li>
                <li><FaCheckCircle /> Living life in light of the Sunnah</li>
                <li><FaCheckCircle /> Introduction to Hadith Sciences</li>
              </ul>
            </div>

            <div className="course-category-modern">
              <div className="category-icon">
                <FaPray />
              </div>
              <h3>Worship & Prayer</h3>
              <ul>
                <li><FaCheckCircle /> Complete Salah (Prayer) Training</li>
                <li><FaCheckCircle /> Janazah (Funeral) Prayer Course</li>
                <li><FaCheckCircle /> Daily Supplications (Duas)</li>
                <li><FaCheckCircle /> Wudu and Ghusl (Ablution)</li>
                <li><FaCheckCircle /> Quranic Supplications</li>
              </ul>
            </div>

            <div className="course-category-modern">
              <div className="category-icon">
                <FaBalanceScale />
              </div>
              <h3>Fiqh & Guidance</h3>
              <ul>
                <li><FaCheckCircle /> Islamic Business Ethics & Solutions</li>
                <li><FaCheckCircle /> Marriage & Divorce Matters</li>
                <li><FaCheckCircle /> Islamic Lifestyle Guidance</li>
                <li><FaCheckCircle /> Zakat Calculation & Distribution</li>
                <li><FaCheckCircle /> Hajj & Umrah Guide</li>
              </ul>
            </div>

            <div className="course-category-modern highlight-premium">
              <div className="category-icon premium">
                <FaRocket />
              </div>
              <h3>Professional Training</h3>
              <p className="premium-badge">Premium Course</p>
              <ul>
                <li><FaCheckCircle /> How to Start Your Own Online Quran Academy</li>
                <li><FaCheckCircle /> How to Create Mobile App & Website</li>
                <li><FaCheckCircle /> How to Run Professional Ads & Build Pages</li>
                <li><FaCheckCircle /> Islamic Content Creation Mastery</li>
                <li><FaCheckCircle /> Online Teaching Best Practices</li>
              </ul>
              <Link to="/courses?filter=premium" className="premium-link">
                <span>View All Premium Courses</span>
                <span className="premium-price">$25 USD each</span>
                <span className="arrow">→</span>
              </Link>
            </div>
          </div>

          <div className="cta-section">
            <Link to="/courses" className="btn-primary large">
              Explore All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Advanced Premium Detail */}
      <section className="premium-detail">
        <div className="container">
          <div className="premium-detail-hero">
            <img
              src="/assets/courses/advanced-premium-grid.svg"
              alt="Advanced premium course collage"
              className="premium-hero-image"
            />
            <div className="premium-hero-text">
              <h2>Advanced Premium Roadmap</h2>
              <p>
                Explore the complete premium catalog delivered by Al Jaami Global Quran Institute.
                Every advanced pathway below keeps the wording you provided while aligning the delivery
                entirely under our institution so that your learners see a single trusted source.
              </p>
            </div>
          </div>

          <div className="premium-detail-grid">
            {advancedPremiumSections.map((section) => (
              <article key={section.id} className="premium-detail-card">
                <h3>{section.title}</h3>
                <ul>
                  {section.bullets.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="premium-detail-footer">
            <img
              src="/assets/courses/islamic-jurisprudence-stack.svg"
              alt="Islamic Jurisprudence volumes"
              className="premium-footer-image"
            />
            <div className="personalization-card">
              <h3>⭐ WANT THE BEST LIST FOR YOU?</h3>
              <p>I can personalize the list depending on:</p>
              <ul>
                {personalizationChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card-modern">
              <div className="stat-icon">📚</div>
              <div className="stat-number">50+</div>
              <div className="stat-label">Courses Available</div>
            </div>
            <div className="stat-card-modern">
              <div className="stat-icon">👨‍🏫</div>
              <div className="stat-number">25+</div>
              <div className="stat-label">Expert Teachers</div>
            </div>
            <div className="stat-card-modern">
              <div className="stat-icon">🌍</div>
              <div className="stat-number">1000+</div>
              <div className="stat-label">Global Students</div>
            </div>
            <div className="stat-card-modern">
              <div className="stat-icon">⭐</div>
              <div className="stat-number">4.9</div>
              <div className="stat-label">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-banner">
        <div className="cta-background">
          <div className="cta-pattern"></div>
        </div>
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Islamic Education Journey?</h2>
            <p>Join thousands of students learning Quran and Sunnah online. Begin your journey today!</p>
            <div className="cta-buttons">
              <button onClick={openWhatsApp} className="btn-primary large">
                <FaWhatsapp /> Contact Us on WhatsApp
              </button>
              <Link to="/contact" className="btn-secondary large">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
