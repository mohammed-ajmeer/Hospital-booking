import React, { useState, useEffect } from 'react';
import './Appointments.css';
import { getDoctors, getTimeSlots, getDiseases } from '../utils/storage';

const Appointments = ({ userEmail }) => {
  const [selectedDate, setSelectedDate] = useState('day0');
  const [selectedSpecialty, setSelectedSpecialty] = useState('cardiology');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientReason, setPatientReason] = useState('');
  const [selectedDisease, setSelectedDisease] = useState('');

  // Generate dynamic dates starting from today
  const getDaysOfWeek = () => {
    const days = [];
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = new Date();
    
    for (let i = 0; i < 6; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const dayName = dayNames[date.getDay()];
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const dateStr = `${month}/${day}`;
      const dayId = `day${i}`;
      
      days.push({
        id: dayId,
        name: i === 0 ? 'Today' : dayName,
        date: dateStr,
        fullDate: date
      });
    }
    return days;
  };

  const daysOfWeek = getDaysOfWeek();

  const specialties = [
    { id: 'cardiology', name: 'Cardiology', icon: '❤️', description: 'Heart & Cardiovascular Care', image: '/images/cordiology_img.jpg', fullDescription: 'Expert treatment for heart diseases, hypertension, and cardiovascular conditions with state-of-the-art technology' },
    { id: 'pulmonology', name: 'Pulmonology', icon: '🫁', description: 'Lungs & Respiratory Health', image: '/images/pulmunology_img.jpg', fullDescription: 'Comprehensive care for respiratory diseases, asthma, and lung conditions with advanced diagnostics' },
    { id: 'orthopedics', name: 'Orthopedics', icon: '🦴', description: 'Bones, Joints & Surgery', image: '/images/ortho_img.jpg', fullDescription: 'Specialized treatment for bone fractures, joint problems, and orthopedic surgery services' },
    { id: 'neurology', name: 'Neurology', icon: '🧠', description: 'Brain & Nervous System', image: '/images/neurology_img.jpg', fullDescription: 'Expert neurological care for headaches, neurological disorders, and brain health management' },
    { id: 'gastro', name: 'Gastroenterology', icon: '🍽️', description: 'Digestive System Care', image: '/images/gastro_IMG.jpg', fullDescription: 'Complete digestive health services including gastrointestinal diagnosis and treatment' },
    { id: 'dermatology', name: 'Dermatology', icon: '🧴', description: 'Skin & Hair Specialists', image: '/images/dermutology_img.jpg', fullDescription: 'Professional skin care and dermatological treatments for all skin types and conditions' }
  ];

  const [doctors, setDoctors] = useState(getDoctors());

  const [timeSlots, setTimeSlots] = useState(getTimeSlots());
  const [diseases, setDiseasesState] = useState(getDiseases());

  // Keep local doctors/timeSlots in sync with storage when they change externally
  useEffect(() => {
    setDoctors(getDoctors());
  }, []);

  useEffect(() => {
    setTimeSlots(getTimeSlots());
  }, []);

  // Listen for storage updates from admin panel and refresh lists
  useEffect(() => {
    const handler = (e) => {
      if (!e?.detail) return;
      if (e.detail.type === 'doctors') {
        const newDoctors = getDoctors();
        setDoctors(newDoctors);
        setSelectedDoctor(prev => {
          if (!prev) return prev;
          const current = newDoctors[selectedSpecialty] || [];
          return current.some(d => d.id === prev) ? prev : null;
        });
      }
      if (e.detail.type === 'timeSlots') {
        const newTimes = getTimeSlots();
        setTimeSlots(newTimes);
        setSelectedTime(prev => (prev && newTimes.includes(prev) ? prev : null));
      }
      if (e.detail.type === 'diseases') {
        setDiseasesState(getDiseases());
      }
    };
    window.addEventListener('dataChanged', handler);
    return () => window.removeEventListener('dataChanged', handler);
  }, [selectedSpecialty]);

  const currentSpecialty = specialties.find(s => s.id === selectedSpecialty);
  const currentDoctors = (doctors && doctors[selectedSpecialty]) ? doctors[selectedSpecialty] : [];
  const currentDoctor = currentDoctors.find(d => d.id === selectedDoctor);

  const handleBookAppointment = () => {
    if (selectedDate && selectedDoctor && selectedTime && patientName && patientAge && patientReason && currentDoctor) {
      // Create a unique key for this booked slot (date + time)
      const slotKey = `${selectedDate}-${selectedTime}`;
      setBookedSlots([...bookedSlots, slotKey]);
      
      // Get day info for display
      const dayInfo = daysOfWeek.find(d => d.id === selectedDate);
      
      // Create appointment object with patient info
      const appointment = {
        id: Date.now(),
        userEmail: userEmail || 'guest@example.com',
        patientName,
        patientAge,
        patientReason,
        doctorName: currentDoctor.name,
        doctorId: currentDoctor.id,
        specialty: currentDoctor.specialty,
        date: dayInfo.date,
        day: dayInfo.name,
        time: selectedTime,
        slotKey,
        bookedAt: new Date().toLocaleDateString()
      };
      
      // Save to localStorage
      const savedAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
      savedAppointments.push(appointment);
      localStorage.setItem('appointments', JSON.stringify(savedAppointments));
      
      alert(`Appointment booked successfully!\n\nPatient: ${patientName}\nAge: ${patientAge}\nDoctor: ${currentDoctor.name}\nDate: ${dayInfo.date}\nTime: ${selectedTime}`);
      
      // Reset form
      setSelectedSpecialty('cardiology');
      setSelectedDoctor(null);
      setSelectedTime(null);
      setPatientName('');
      setPatientAge('');
      setPatientReason('');
      setBookingStep(1);
    }
  };

  return (
    <div className="appointments-container">
      {/* Hero Section */}
      <section className="appointments-hero">
        <div className="appointments-hero-content">
          <h1>Book Your Appointment</h1>
          <p>Schedule a consultation with our expert doctors</p>
        </div>
      </section>

      {/* Booking Steps */}
      <section className="booking-steps">
        <div className="steps-indicator">
          <div className={`step ${bookingStep >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Specialty</div>
          </div>
          <div className="step-connector"></div>
          <div className={`step ${bookingStep >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Doctor</div>
          </div>
          <div className="step-connector"></div>
          <div className={`step ${bookingStep >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Date & Time</div>
          </div>
          <div className="step-connector"></div>
          <div className={`step ${bookingStep >= 4 ? 'active' : ''}`}>
            <div className="step-number">4</div>
            <div className="step-label">Patient Info</div>
          </div>
        </div>
      </section>

      {/* Booking Content */}
      <section className="booking-content">
        <div className="booking-intro">
          <div className="booking-icon">❤️</div>
          <h2>Your Health Matters to Us</h2>
          <p>Book your appointment with our expert medical professionals and get the care you deserve. Quick, easy, and reliable healthcare scheduling.</p>
        </div>

        <div className="booking-wrapper">
          {/* Step 1: Select Specialty */}
          <div className={`booking-step ${bookingStep === 1 ? 'active' : ''}`}>
            <h2>Select Specialty</h2>
            <div className="specialty-grid">
              {specialties.map(specialty => (
                <div
                  key={specialty.id}
                  className={`specialty-card ${selectedSpecialty === specialty.id ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedSpecialty(specialty.id);
                    setSelectedDoctor(null);
                    setBookingStep(2);
                  }}
                >
                  <div className="specialty-image">
                    <img src={specialty.image} alt={specialty.name} />
                  </div>
                  <div className="specialty-content">
                    <div className="specialty-icon">{specialty.icon}</div>
                    <h3>{specialty.name}</h3>
                    <p className="specialty-short-desc">{specialty.description}</p>
                    <p className="specialty-full-desc">{specialty.fullDescription}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2: Select Doctor */}
          <div className={`booking-step ${bookingStep === 2 ? 'active' : ''}`}>
            <h2>Select Doctor - {currentSpecialty?.name}</h2>
            <div className="doctors-grid">
              {currentDoctors.map(doctor => (
                <div
                  key={doctor.id}
                  className={`doctor-card ${selectedDoctor === doctor.id ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedDoctor(doctor.id);
                    setBookingStep(3);
                  }}
                >
                  <img src={doctor.photo} alt={doctor.name} className="doctor-avatar" />
                  <div className="doctor-info">
                    <h3>{doctor.name}</h3>
                    <p className="specialty">{doctor.specialty}</p>
                    <p className="experience-text">Experience: {doctor.experience}</p>
                    <div className="doctor-details">
                      <span className="rating">⭐ {doctor.rating} Rating</span>
                    </div>
                  </div>
                  <div className="doctor-selection-badge">
                    {selectedDoctor === doctor.id && <span>✓</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3: Select Date & Time */}
          <div className={`booking-step ${bookingStep === 3 ? 'active' : ''}`}>
            <h2>Select Date & Time</h2>
            
            {/* Days of Week */}
            <div className="date-selection">
              <h3>Choose a Day</h3>
              <div className="days-grid">
                {daysOfWeek.map(day => (
                  <div
                    key={day.id}
                    className={`day-card ${selectedDate === day.id ? 'selected' : ''}`}
                    onClick={() => setSelectedDate(day.id)}
                  >
                    <div className="day-name">{day.name}</div>
                    <div className="day-date">{day.date}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div className="time-selection">
              <h3>Choose a Time Slot</h3>
              <div className="times-grid">
                {timeSlots.map(time => {
                  const slotId = `${selectedDate}-${time}`;
                  const isBooked = bookedSlots.includes(slotId);
                  return (
                    <div
                      key={time}
                      className={`time-card ${selectedTime === time ? 'selected' : ''} ${isBooked ? 'booked' : ''}`}
                      onClick={() => !isBooked && setSelectedTime(time)}
                      title={isBooked ? 'Already booked' : 'Available'}
                    >
                      {time}
                      {isBooked && <div className="booked-time-label">Booked</div>}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Summary & Confirm */}
            {selectedDoctor && selectedDate && selectedTime && currentDoctor && (
              <div className="booking-summary">
                <h3>Appointment Summary</h3>
                <div className="summary-details">
                  <div className="summary-item">
                    <span className="label">Doctor:</span>
                    <span className="value">{currentDoctor.name}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Specialty:</span>
                    <span className="value">{currentDoctor.specialty}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Date:</span>
                    <span className="value">{selectedDate.charAt(0).toUpperCase() + selectedDate.slice(1)}, {daysOfWeek.find(d => d.id === selectedDate)?.date}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Time:</span>
                    <span className="value">{selectedTime}</span>
                  </div>
                </div>
                <button className="next-button" onClick={() => setBookingStep(4)}>
                  Continue to Patient Info →
                </button>
              </div>
            )}
          </div>

          {/* Step 4: Patient Information */}
          <div className={`booking-step ${bookingStep === 4 ? 'active' : ''}`}>
            <h2>Patient Information</h2>
            <div className="patient-form">
              <div className="form-group">
                <label htmlFor="patientName">Full Name *</label>
                <input
                  type="text"
                  id="patientName"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter your full name"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="patientAge">Age *</label>
                <input
                  type="number"
                  id="patientAge"
                  value={patientAge}
                  onChange={(e) => setPatientAge(e.target.value)}
                  placeholder="Enter your age"
                  min="1"
                  max="120"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="patientReason">Reason for Visit *</label>
                <div className="reason-select-wrapper">
                  <select value={selectedDisease} onChange={(e) => setSelectedDisease(e.target.value)} className="disease-select">
                    <option value="">-- Choose common reason --</option>
                    {diseases.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <button type="button" className="small-btn" onClick={() => { if (selectedDisease) setPatientReason(selectedDisease); }}>Use</button>
                </div>
                <textarea
                  id="patientReason"
                  value={patientReason}
                  onChange={(e) => setPatientReason(e.target.value)}
                  placeholder="Describe your symptoms or reason for consultation"
                  className="form-textarea"
                  rows="4"
                ></textarea>
              </div>

              {/* Patient Info Summary */}
              <div className="patient-summary">
                <h3>Appointment Details</h3>
                <div className="summary-details">
                  <div className="summary-item">
                    <span className="label">Doctor:</span>
                    <span className="value">{currentDoctor ? currentDoctor.name : 'Not selected'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Specialty:</span>
                    <span className="value">{currentDoctor ? currentDoctor.specialty : 'Not selected'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Date:</span>
                    <span className="value">{daysOfWeek.find(d => d.id === selectedDate)?.name}, {daysOfWeek.find(d => d.id === selectedDate)?.date}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Time:</span>
                    <span className="value">{selectedTime}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Patient Name:</span>
                    <span className="value">{patientName || 'Not entered'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Age:</span>
                    <span className="value">{patientAge || 'Not entered'}</span>
                  </div>
                </div>

                <button 
                  className="confirm-button" 
                  onClick={handleBookAppointment}
                  disabled={!patientName || !patientAge || !patientReason}
                >
                  Complete Booking
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="booking-navigation">
          {bookingStep > 1 && (
            <button className="nav-button prev" onClick={() => setBookingStep(bookingStep - 1)}>
              ← Previous
            </button>
          )}
          {bookingStep < 4 && bookingStep !== 3 && (
            <button 
              className="nav-button next" 
              onClick={() => setBookingStep(bookingStep + 1)}
              disabled={bookingStep === 1 && !selectedSpecialty || bookingStep === 2 && !selectedDoctor}
            >
              Next →
            </button>
          )}
          {bookingStep === 4 && (
            <button 
              className="nav-button prev" 
              onClick={() => setBookingStep(3)}
            >
              ← Back
            </button>
          )}
        </div>
      </section>
    </div>
  );
};

export default Appointments;
