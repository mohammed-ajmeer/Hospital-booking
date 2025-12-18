import React, { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filterRating, setFilterRating] = useState('all');

  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'Patient',
      image: '👤',
      rating: 5,
      text: 'The appointment booking system was so easy to use! I got an appointment with Dr. Rajesh Kumar within minutes. The entire experience was smooth and professional.',
      specialty: 'Cardiology'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Patient',
      image: '👩‍⚕️',
      rating: 5,
      text: 'Exceptional healthcare! The doctors are highly skilled and compassionate. I felt comfortable and well-cared for. Will definitely recommend to my family and friends.',
      specialty: 'Neurology'
    },
    {
      id: 3,
      name: 'Amit Singh',
      role: 'Patient',
      image: '👨‍💼',
      rating: 4,
      text: 'Great service and very professional staff. The booking process was convenient, and the appointment reminder was helpful. Highly satisfied with the treatment.',
      specialty: 'Orthopedics'
    },
    {
      id: 4,
      name: 'Neha Gupta',
      role: 'Patient',
      image: '👩‍🦰',
      rating: 5,
      text: 'I visited LifeCare Plus for a routine checkup and was impressed with their modern facilities and friendly staff. The doctors took time to explain everything clearly.',
      specialty: 'General Medicine'
    },
    {
      id: 5,
      name: 'Vikram Reddy',
      role: 'Patient',
      image: '👨‍🎓',
      rating: 5,
      text: 'Excellent appointment system! No waiting, quick consultations, and the follow-up care was outstanding. This is the best healthcare experience I\'ve had.',
      specialty: 'Pulmonology'
    },
    {
      id: 6,
      name: 'Anjali Patel',
      role: 'Patient',
      image: '👩‍🔬',
      rating: 4,
      text: 'Very impressed with the professional approach of the entire team. The booking app made scheduling my appointments so convenient. Highly recommend!',
      specialty: 'Dermatology'
    }
  ];

  const filteredTestimonials = filterRating === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.rating === parseInt(filterRating));

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % filteredTestimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? filteredTestimonials.length - 1 : prevIndex - 1
    );
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  const currentTestimonial = filteredTestimonials[currentIndex];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>
        ★
      </span>
    ));
  };

  return (
    <div className="testimonials-container">
      {/* Hero Section */}
      <section className="testimonials-hero">
        <div className="testimonials-hero-content">
          <h1>What Our Patients Say</h1>
          <p>Real stories from real patients who trust us with their health</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="testimonials-stats">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">10K+</div>
            <p>Happy Patients</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">4.9⭐</div>
            <p>Average Rating</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">95%</div>
            <p>Satisfaction Rate</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <p>Support Available</p>
          </div>
        </div>
      </section>

      {/* Main Testimonials Section */}
      <section className="testimonials-content">
        <div className="testimonials-wrapper">
          {/* Featured Testimonial */}
          <div className="featured-testimonial">
            <div className="featured-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">{currentTestimonial.image}</div>
                <div className="testimonial-meta">
                  <h3>{currentTestimonial.name}</h3>
                  <p className="meta-role">{currentTestimonial.role}</p>
                  <p className="meta-specialty">{currentTestimonial.specialty}</p>
                </div>
              </div>

              <div className="rating">
                {renderStars(currentTestimonial.rating)}
              </div>

              <p className="testimonial-text">"{currentTestimonial.text}"</p>

              {/* Navigation Dots */}
              <div className="dots-container">
                {filteredTestimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => handleDotClick(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                  ></button>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="carousel-controls">
                <button className="control-button prev" onClick={handlePrev}>
                  ← Previous
                </button>
                <button className="control-button next" onClick={handleNext}>
                  Next →
                </button>
              </div>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="testimonials-sidebar">
            <div className="filter-section">
              <h3>Filter by Rating</h3>
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${filterRating === 'all' ? 'active' : ''}`}
                  onClick={() => {
                    setFilterRating('all');
                    setCurrentIndex(0);
                  }}
                >
                  All ({testimonials.length})
                </button>
                {[5, 4].map(rating => (
                  <button
                    key={rating}
                    className={`filter-btn ${filterRating === rating.toString() ? 'active' : ''}`}
                    onClick={() => {
                      setFilterRating(rating.toString());
                      setCurrentIndex(0);
                    }}
                  >
                    {rating}⭐ ({testimonials.filter(t => t.rating === rating).length})
                  </button>
                ))}
              </div>
            </div>

            <div className="testimonials-grid">
              <h3>Recent Reviews</h3>
              {filteredTestimonials.slice(0, 3).map((testimonial) => (
                <div key={testimonial.id} className="grid-card">
                  <div className="card-avatar">{testimonial.image}</div>
                  <div className="card-content">
                    <p className="card-name">{testimonial.name}</p>
                    <div className="card-rating">
                      {renderStars(testimonial.rating)}
                    </div>
                    <p className="card-text">{testimonial.text.substring(0, 80)}...</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Testimonials Grid */}
      <section className="all-testimonials">
        <h2>All Patient Reviews</h2>
        <div className="full-grid">
          {filteredTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card-full">
              <div className="card-header-full">
                <div className="avatar-large">{testimonial.image}</div>
                <div className="header-info">
                  <h4>{testimonial.name}</h4>
                  <p className="specialty-tag">{testimonial.specialty}</p>
                </div>
              </div>
              <div className="card-rating-full">
                {renderStars(testimonial.rating)}
              </div>
              <p className="card-text-full">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="testimonials-cta">
        <h2>Join Thousands of Satisfied Patients</h2>
        <p>Book your appointment today and experience the LifeCare Plus difference</p>
        <button className="cta-button">Book an Appointment</button>
      </section>
    </div>
  );
};

export default Testimonials;
