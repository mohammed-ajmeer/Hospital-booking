import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = ({ userName }) => {
  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to LifeCare Plus</h1>
          <h2>Your Health, Our Priority</h2>
          {userName && <p>Welcome back, {userName}!</p>}
          <Link to="/appointments" className="cta-button">Book Appointment</Link>
        </div>
        <div className="hero-photo hero-photo-right" aria-hidden>
          <img src="/images/doctor_home.jpg" alt="Healthcare professionals" />
        </div>
      </section>
      
      <section className="features">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-image">
              <img src="/images/247.jpg" alt="24/7 Emergency Care" />
            </div>
            <div className="service-content">
              <div className="service-icon">🏥</div>
              <h3>24/7 Emergency Care</h3>
              <p>Round-the-clock emergency medical services with rapid response teams and state-of-the-art facilities to handle any medical emergency.</p>
            </div>
          </div>
          <div className="service-card">
            <div className="service-image">
              <img src="/images/doctor_icon.jpg" alt="Expert Doctors" />
            </div>
            <div className="service-content">
              <div className="service-icon">�‍⚕️</div>
              <h3>Expert Doctors</h3>
              <p>Team of highly qualified and experienced medical professionals dedicated to providing exceptional healthcare services.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="what-we-do">
        <div className="section-title">
          <h2>What We Do</h2>
          <p>Providing comprehensive healthcare solutions with cutting-edge technology and compassionate care</p>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-image">
              <img src="/images/diagnostics.jpg" alt="Advanced Diagnostics" />
            </div>
            <div className="service-content">
              <div className="service-icon">🔬</div>
              <h3>Advanced Diagnostics</h3>
              <p>Our state-of-the-art diagnostic facilities provide quick and accurate results, utilizing the latest medical technology and expert analysis for precise diagnostics.</p>
            </div>
          </div>
          <div className="service-card">
            <div className="service-image">
              <img src="/images/spl-doctor.jpg" alt="Specialized Treatment" />
            </div>
            <div className="service-content">
              <div className="service-icon">💊</div>
              <h3>Specialized Treatment</h3>
              <p>Personalized treatment plans designed by expert medical professionals, ensuring the best possible care for each patient's unique needs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="partners">
        <div className="section-title">
          <h2>Our Trusted Partners</h2>
          <p>Working together with leading healthcare institutions to provide the best care</p>
        </div>
        <div className="partners-slider">
          <div className="partners-track">
            {Array(8).fill().map((_, i) => {
              const logos = ['logo_1.jpg', 'logo_2.jpg', 'logo_3.jpg', 'logo_4.jpg', 'logo_5.jpg', 'logo_6.jpg'];
              const logo = logos[i % logos.length];
              return (
                <div className="partner-card" key={i}>
                  <img src={`/images/${logo}`} alt={`Healthcare Partner ${i + 1}`} />
                </div>
              );
            })}
          </div>
          <div className="partners-track" aria-hidden={true}>
            {Array(8).fill().map((_, i) => {
              const logos = ['logo_1.jpg', 'logo_2.jpg', 'logo_3.jpg', 'logo_4.jpg', 'logo_5.jpg', 'logo_6.jpg'];
              const logo = logos[i % logos.length];
              return (
                <div className="partner-card" key={i + 8}>
                  <img src={`/images/${logo}`} alt={`Healthcare Partner ${i + 1}`} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>LifeCare Plus</h3>
            <p>Providing quality healthcare services with compassion and expertise.</p>
            <div className="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z"/>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm6.066 9.645c.183 4.04-2.83 8.544-8.164 8.544-1.622 0-3.131-.476-4.402-1.291 1.524.18 3.045-.244 4.252-1.189-1.256-.023-2.317-.854-2.684-1.995.451.086.895.061 1.298-.049-1.381-.278-2.335-1.522-2.304-2.853.388.215.83.344 1.301.359-1.279-.855-1.641-2.544-.889-3.835 1.416 1.738 3.533 2.881 5.92 3.001-.419-1.796.944-3.527 2.799-3.527.825 0 1.572.349 2.096.907.654-.128 1.27-.368 1.824-.697-.215.671-.67 1.233-1.263 1.589.581-.07 1.135-.224 1.649-.453-.384.578-.87 1.084-1.433 1.489z"/>
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 1.109c0 .613-.493 1.109-1.1 1.109zm8 6.891h-1.998v-2.861c0-1.881-2.002-1.722-2.002 0v2.861h-2v-6h2v1.093c.872-1.616 4-1.736 4 1.548v3.359z"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/about">About Us</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/doctors">Our Doctors</a></li>
              <li><a href="/appointments">Book Appointment</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Services</h3>
            <ul className="footer-links">
              <li><a href="/emergency">Emergency Care</a></li>
              <li><a href="/checkup">Health Check-up</a></li>
              <li><a href="/treatments">Treatments</a></li>
              <li><a href="/pharmacy">Pharmacy</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact Us</h3>
            <ul className="footer-links">
              <li>📍 123 Healthcare Ave</li>
              <li>📞 +1 234 567 890</li>
              <li>✉️ info@lifecareplus.com</li>
              <li>⏰ Open 24/7</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 LifeCare Plus. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;