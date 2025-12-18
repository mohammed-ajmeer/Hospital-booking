import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitStatus, setSubmitStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate form
    if (!formData.name || !formData.email || !formData.phone || !formData.subject || !formData.message) {
      alert('Please fill in all fields');
      setLoading(false);
      return;
    }

    // Simulate form submission
    setTimeout(() => {
      // Save to localStorage for demonstration
      const savedMessages = JSON.parse(localStorage.getItem('contactMessages')) || [];
      savedMessages.push({
        id: Date.now(),
        ...formData,
        submittedAt: new Date().toLocaleDateString()
      });
      localStorage.setItem('contactMessages', JSON.stringify(savedMessages));

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });

      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);

      setLoading(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Us',
      details: ['123 Healthcare Avenue', 'Medical City, MC 12345'],
      link: '#'
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: ['+1 (800) 123-4567', '+1 (800) 987-6543'],
      link: 'tel:+18001234567'
    },
    {
      icon: '✉️',
      title: 'Email Us',
      details: ['info@lifecareplus.com', 'support@lifecareplus.com'],
      link: 'mailto:info@lifecareplus.com'
    },
    {
      icon: '⏰',
      title: 'Working Hours',
      details: ['Open 24/7', 'Emergency: Always Available'],
      link: '#'
    }
  ];

  const departments = [
    { name: 'General Inquiry', email: 'info@lifecareplus.com' },
    { name: 'Appointments', email: 'appointments@lifecareplus.com' },
    { name: 'Medical Records', email: 'records@lifecareplus.com' },
    { name: 'Billing', email: 'billing@lifecareplus.com' },
    { name: 'Emergency', email: 'emergency@lifecareplus.com' }
  ];

  return (
    <div className="contact-container">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Get in Touch</h1>
          <p>We're here to help. Reach out to us anytime</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="contact-info-grid">
          {contactInfo.map((info, index) => (
            <div key={index} className="info-card">
              <div className="info-icon">{info.icon}</div>
              <h3>{info.title}</h3>
              {info.details.map((detail, idx) => (
                <p key={idx}>{detail}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-content">
        <div className="contact-wrapper">
          {/* Contact Form */}
          <div className="contact-form-section">
            <h2>Send Us a Message</h2>
            <p className="form-subtitle">We'll get back to you as soon as possible</p>

            {submitStatus === 'success' && (
              <div className="success-message">
                <span className="success-icon">✓</span>
                <p>Thank you for your message! We'll contact you soon.</p>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (800) 123-4567"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your inquiry..."
                  className="form-textarea"
                  rows="6"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="submit-button"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Quick Contact & Departments */}
          <div className="contact-sidebar">
            <div className="quick-contact">
              <h3>Quick Contact</h3>
              <div className="contact-quick-info">
                <div className="quick-item">
                  <span className="quick-label">Emergency?</span>
                  <a href="tel:911" className="quick-link">Call 911 or +1 800-123-4567</a>
                </div>
                <div className="quick-item">
                  <span className="quick-label">Available 24/7</span>
                  <p>Our team is always ready to assist you</p>
                </div>
              </div>
            </div>

            <div className="departments">
              <h3>Contact Departments</h3>
              <div className="departments-list">
                {departments.map((dept, index) => (
                  <div key={index} className="dept-item">
                    <span className="dept-icon">→</span>
                    <div className="dept-info">
                      <p className="dept-name">{dept.name}</p>
                      <a href={`mailto:${dept.email}`} className="dept-email">
                        {dept.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="faq-link">
              <h3>FAQs</h3>
              <p>Find answers to common questions about our services</p>
              <button className="faq-button">View FAQs</button>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <h2>Visit Our Facility</h2>
        <div className="map-container">
          <div className="map-placeholder">
            <div className="map-icon">📍</div>
            <p>123 Healthcare Avenue, Medical City, MC 12345</p>
            <button className="map-button">Get Directions</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="contact-cta">
        <h2>Ready to Book Your Appointment?</h2>
        <p>Don't wait, schedule your consultation with our expert doctors today</p>
        <button className="cta-button">Book Now</button>
      </section>
    </div>
  );
};

export default Contact;
