import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About LifeCare Plus</h1>
          <p>Pioneering Healthcare Excellence Since 2015</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="mv-content">
          <div className="mission-box">
            <div className="mv-icon">🎯</div>
            <h2>Our Mission</h2>
            <p>To provide accessible, high-quality healthcare services that prioritize patient wellbeing and foster healthier communities through compassionate care and medical innovation.</p>
          </div>
          <div className="vision-box">
            <div className="mv-icon">🌟</div>
            <h2>Our Vision</h2>
            <p>To be a leading healthcare institution recognized globally for delivering exceptional medical services, advancing healthcare technology, and transforming patient outcomes through evidence-based practices.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="section-title">
          <h2>Why Choose LifeCare Plus?</h2>
          <p>We stand out with our commitment to excellence and patient care</p>
        </div>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-number">01</div>
            <h3>Expert Medical Team</h3>
            <p>Board-certified doctors and specialists with decades of combined experience in their respective fields.</p>
          </div>
          <div className="feature-item">
            <div className="feature-number">02</div>
            <h3>State-of-the-Art Facilities</h3>
            <p>Latest medical technology and equipment ensuring accurate diagnosis and effective treatment.</p>
          </div>
          <div className="feature-item">
            <div className="feature-number">03</div>
            <h3>24/7 Emergency Care</h3>
            <p>Round-the-clock emergency services with rapid response teams ready for any medical situation.</p>
          </div>
          <div className="feature-item">
            <div className="feature-number">04</div>
            <h3>Patient-Centric Approach</h3>
            <p>We prioritize patient comfort, dignity, and satisfaction in every aspect of care delivery.</p>
          </div>
          <div className="feature-item">
            <div className="feature-number">05</div>
            <h3>Affordable Healthcare</h3>
            <p>Quality medical services at competitive rates with flexible payment options for all patients.</p>
          </div>
          <div className="feature-item">
            <div className="feature-number">06</div>
            <h3>Holistic Wellness</h3>
            <p>Comprehensive approach to health including preventive care, treatment, and rehabilitation services.</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="story-content">
          <div className="story-text">
            <h2>Our Journey</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-details">
                  <h4>2015 - The Beginning</h4>
                  <p>LifeCare Plus was born from a vision to revolutionize healthcare in our community. With just a small clinic and a dedicated team of 5 doctors, we started with a single goal: make quality healthcare accessible to everyone.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-details">
                  <h4>2017 - Expansion Phase</h4>
                  <p>Our commitment to excellence paid off. We expanded to 3 branches across the city, introduced advanced diagnostic equipment, and grew our team to 40+ healthcare professionals serving over 5,000 patients annually.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-details">
                  <h4>2019 - Innovation Era</h4>
                  <p>We embraced digital transformation with online consultations, AI-powered diagnosis systems, and a mobile health app. Our 24/7 emergency services became recognized across the region for rapid response and expertise.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-details">
                  <h4>2022 - Recognition & Growth</h4>
                  <p>Achieving ISO certification and multiple healthcare awards, we opened our flagship hospital with 200+ beds, 25+ medical specialties, and a team of 150+ experts. We crossed the milestone of 30,000+ patients treated.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-details">
                  <h4>2025 - Present Day</h4>
                  <p>Today, LifeCare Plus is a trusted healthcare leader serving 50,000+ patients with state-of-the-art facilities, cutting-edge technology, and a team dedicated to transforming lives through compassionate, quality care.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="story-image">
            <img src="/images/doctor_home.jpg" alt="LifeCare Plus Hospital" />
          </div>
        </div>
      </section>

      {/* Achievements & Stats */}
      <section className="achievements">
        <div className="section-title">
          <h2>Our Achievements</h2>
          <p>Milestones in our journey to healthcare excellence</p>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <h3 className="stat-number">50K+</h3>
            <p>Patients Treated</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">150+</h3>
            <p>Expert Doctors</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">98%</h3>
            <p>Patient Satisfaction</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">25+</h3>
            <p>Medical Specialties</p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="core-values">
        <div className="section-title">
          <h2>Our Core Values</h2>
          <p>The principles that guide everything we do</p>
        </div>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">❤️</div>
            <h3>Compassion</h3>
            <p>We treat every patient with empathy and understanding, recognizing their unique needs and concerns.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🎯</div>
            <h3>Excellence</h3>
            <p>We strive for excellence in all aspects, from medical expertise to customer service and facility standards.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h3>Integrity</h3>
            <p>We maintain the highest ethical standards in all our operations and patient interactions.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🔬</div>
            <h3>Innovation</h3>
            <p>We embrace technological advancement and modern medical practices to improve patient outcomes.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <h2>Ready to Experience Quality Healthcare?</h2>
        <p>Schedule your appointment with our expert medical team today</p>
        <Link to="/appointments" className="cta-button">Book an Appointment</Link>
      </section>
    </div>
  );
};

export default About;
