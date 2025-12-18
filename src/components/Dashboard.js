import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import './Dashboard.css';
import { getDoctors, setDoctors, getTimeSlots, setTimeSlots, getDiseases, setDiseases } from '../utils/storage';

const Dashboard = ({ userEmail }) => {
  const ADMIN_EMAIL = 'ajeeajmeer76@gmail.com';
  const isAdmin = userEmail === ADMIN_EMAIL;

  const [userAppointments, setUserAppointments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editDoctorId, setEditDoctorId] = useState(null);
  const [editTime, setEditTime] = useState(null);

  const [doctors, setLocalDoctors] = useState(getDoctors());
  const [timeSlots, setLocalTimeSlots] = useState(getTimeSlots());
  const [diseases, setLocalDiseases] = useState(getDiseases());

  // Small subcomponents for admin controls (defined before any early return so their hooks are always registered)
  const DoctorManager = ({ doctors, addDoctor, removeDoctor }) => {
    const [specialty, setSpecialty] = useState(Object.keys(doctors)[0] || 'cardiology');
    const [name, setName] = useState('');
    const [experience, setExperience] = useState('');

    useEffect(() => {
      const keys = Object.keys(doctors || {});
      if (keys.length && !keys.includes(specialty)) setSpecialty(keys[0]);
    }, [doctors, specialty]);

    return (
      <div>
        <div className="form-row">
          <label>Specialty:</label>
          <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
            {Object.keys(doctors).map(key => (
              <option key={key} value={key}>{key.charAt(0).toUpperCase() + key.slice(1)}</option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Doctor Name:</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Dr. Name" />
        </div>
        <div className="form-row">
          <label>Experience:</label>
          <input value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="e.g., 10 years" />
        </div>
        <div className="form-row">
          <button onClick={() => { addDoctor(specialty, name, experience); setName(''); setExperience(''); }}>Add Doctor</button>
        </div>

        <div className="list">
          {Object.entries(doctors).map(([key, list]) => (
            <div key={key} className="list-section">
              <h5>{key.charAt(0).toUpperCase() + key.slice(1)}</h5>
              <ul>
                {list.map(d => (
                  <li key={d.id}>{d.name} <button className="small-btn" onClick={() => removeDoctor(d.id)}>Delete</button></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const TimeSlotManager = ({ timeSlots, addTimeSlot, removeTimeSlot }) => {
    const [time, setTime] = useState('');
    return (
      <div>
        <div className="form-row">
          <input placeholder="e.g., 05:00 PM" value={time} onChange={(e) => setTime(e.target.value)} />
          <button onClick={() => { addTimeSlot(time); setTime(''); }}>Add Time</button>
        </div>
        <ul className="list">
          {timeSlots.map(t => (
            <li key={t}>{t} <button className="small-btn" onClick={() => removeTimeSlot(t)}>Delete</button></li>
          ))}
        </ul>
      </div>
    );
  };

  const DiseaseManager = ({ diseases, addDisease, removeDisease }) => {
    const [name, setName] = useState('');
    return (
      <div>
        <div className="form-row">
          <input placeholder="Disease name" value={name} onChange={(e) => setName(e.target.value)} />
          <button onClick={() => { addDisease(name); setName(''); }}>Add</button>
        </div>
        <ul className="list">
          {diseases.map(d => (
            <li key={d}>{d} <button className="small-btn" onClick={() => removeDisease(d)}>Delete</button></li>
          ))}
        </ul>
      </div>
    );
  };

  // Sync with storage when changed elsewhere
  useEffect(() => {
    setLocalDoctors(getDoctors());
  }, []);

  useEffect(() => {
    setLocalTimeSlots(getTimeSlots());
  }, []);

  useEffect(() => {
    setLocalDiseases(getDiseases());
  }, []);

  // Listen for storage updates (external changes)
  useEffect(() => {
    const handler = (e) => {
      if (!e?.detail) return;
      if (e.detail.type === 'doctors') setLocalDoctors(getDoctors());
      if (e.detail.type === 'timeSlots') setLocalTimeSlots(getTimeSlots());
      if (e.detail.type === 'diseases') setLocalDiseases(getDiseases());
    };
    window.addEventListener('dataChanged', handler);
    return () => window.removeEventListener('dataChanged', handler);
  }, []);

  useEffect(() => {
    // Load all appointments and filter by current user email
    const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const userApts = allAppointments.filter(apt => apt.userEmail === userEmail);
    setUserAppointments(userApts.sort((a, b) => b.id - a.id));
  }, [userEmail]);

  if (!isAdmin) {
    return <Navigate to="/appointments" replace />;
  }

  const getDoctorName = (doctorId) => {
    for (const specialty in doctors) {
      const doc = doctors[specialty].find(d => d.id === doctorId);
      if (doc) return doc.name;
    }
    return 'Unknown Doctor';
  };

  const getSpecialtyKey = (specialty) => {
    if (!specialty) return '';
    const key = specialty.toLowerCase().replace(/ /g, '');
    if (key.includes('gastro')) return 'gastro';
    return key;
  };

  // Admin helpers
  const addDoctor = (specialtyKey, name, experience = '', rating = 4.5) => {
    if (!name || !specialtyKey) return;
    const current = { ...doctors };
    const ids = Object.values(current).flat().map(d => d.id);
    const nextId = ids.length ? Math.max(...ids) + 1 : 1;
    const newDoctor = { id: nextId, name, specialty: specialtyKey.charAt(0).toUpperCase() + specialtyKey.slice(1), experience, rating, photo: '/images/doctor_icon.jpg' };
    current[specialtyKey] = current[specialtyKey] ? [...current[specialtyKey], newDoctor] : [newDoctor];
    setLocalDoctors(current);
    setDoctors(current);
  };

  const removeDoctor = (doctorId) => {
    const current = { ...doctors };
    for (const key in current) {
      current[key] = current[key].filter(d => d.id !== doctorId);
    }
    setLocalDoctors(current);
    setDoctors(current);
  };

  const addTimeSlot = (timeStr) => {
    if (!timeStr) return;
    const current = [...timeSlots];
    if (!current.includes(timeStr)) current.push(timeStr);
    setLocalTimeSlots(current);
    setTimeSlots(current);
  };

  const removeTimeSlot = (timeStr) => {
    const current = timeSlots.filter(t => t !== timeStr);
    setLocalTimeSlots(current);
    setTimeSlots(current);
  };

  const addDisease = (name) => {
    if (!name) return;
    const current = [...diseases];
    if (!current.includes(name)) current.push(name);
    setLocalDiseases(current);
    setDiseases(current);
  };

  const removeDisease = (name) => {
    const current = diseases.filter(d => d !== name);
    setLocalDiseases(current);
    setDiseases(current);
  };


  const handleEditDoctor = (appointmentId, currentDoctorId) => {
    setEditingId(appointmentId);
    setEditDoctorId(currentDoctorId);
  };

  const handleEditTime = (appointmentId, currentTime) => {
    setEditingId(appointmentId);
    setEditTime(currentTime);
  };

  const handleSaveDoctor = (appointmentId) => {
    const updatedAppointments = userAppointments.map(apt => 
      apt.id === appointmentId 
        ? { ...apt, doctorId: editDoctorId, doctorName: getDoctorName(editDoctorId) }
        : apt
    );
    setUserAppointments(updatedAppointments);
    
    // Update localStorage
    const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const updatedAll = allAppointments.map(apt =>
      apt.id === appointmentId
        ? { ...apt, doctorId: editDoctorId, doctorName: getDoctorName(editDoctorId) }
        : apt
    );
    localStorage.setItem('appointments', JSON.stringify(updatedAll));
    
    setEditingId(null);
    setEditDoctorId(null);
  };

  const handleSaveTime = (appointmentId) => {
    const updatedAppointments = userAppointments.map(apt =>
      apt.id === appointmentId
        ? { ...apt, time: editTime }
        : apt
    );
    setUserAppointments(updatedAppointments);
    
    // Update localStorage
    const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const updatedAll = allAppointments.map(apt =>
      apt.id === appointmentId
        ? { ...apt, time: editTime }
        : apt
    );
    localStorage.setItem('appointments', JSON.stringify(updatedAll));
    
    setEditingId(null);
    setEditTime(null);
  };

  const handleCancelAppointment = (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      const updatedAppointments = userAppointments.filter(apt => apt.id !== appointmentId);
      setUserAppointments(updatedAppointments);
      
      // Update localStorage
      const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
      const updatedAll = allAppointments.filter(apt => apt.id !== appointmentId);
      localStorage.setItem('appointments', JSON.stringify(updatedAll));
    }
  };

  return (
    <div className="dashboard-container">
      {/* Hero Section */}
      <section className="dashboard-hero">
        <div className="dashboard-hero-content">
          <h1>My Appointments</h1>
          <p>Manage your healthcare appointments</p>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="dashboard-content">
        <div className="dashboard-header">
          <div className="header-info">
            <h2>Your Appointments</h2>
            <p className="email-display">📧 {userEmail}</p>
          </div>
          <div className="appointments-count">
            <div className="count-card">
              <div className="count-number">{userAppointments.length}</div>
              <div className="count-label">Total Appointments</div>
            </div>
          </div>
        </div>

        {/* Admin Panel to manage doctors, times, diseases */}
        <section className="admin-panel">
          <h3>Admin Settings</h3>
          <div className="admin-grid">
            <div className="admin-card">
              <h4>Doctors</h4>
              <DoctorManager
                doctors={doctors}
                addDoctor={addDoctor}
                removeDoctor={removeDoctor}
              />
            </div>

            <div className="admin-card">
              <h4>Time Slots</h4>
              <TimeSlotManager
                timeSlots={timeSlots}
                addTimeSlot={addTimeSlot}
                removeTimeSlot={removeTimeSlot}
              />
            </div>

            <div className="admin-card">
              <h4>Diseases</h4>
              <DiseaseManager
                diseases={diseases}
                addDisease={addDisease}
                removeDisease={removeDisease}
              />
            </div>
          </div>
        </section>

        {userAppointments.length > 0 ? (
          <div className="appointments-list">
            {userAppointments.map((appointment) => (
              <div key={appointment.id} className="appointment-card">
                <div className="card-status">
                  <span className="status-badge">📅 Upcoming</span>
                </div>

                <div className="card-content">
                  {/* Patient Info */}
                  <div className="info-section patient-section">
                    <h3>Patient Information</h3>
                    <div className="patient-header">
                      <div className="patient-avatar-large">👤</div>
                      <div className="patient-main">
                        <h4 className="patient-name">{appointment.patientName || 'Unknown'}</h4>
                        <div className="patient-meta">
                          <span className="meta-item">Age: <strong>{appointment.patientAge || '-'}</strong></span>
                          <span className="meta-item">ID: <strong>{appointment.id}</strong></span>
                          <span className="meta-item">Booked: <strong>{appointment.bookedAt || '-'}</strong></span>
                        </div>
                      </div>
                      <div className="patient-actions">
                        <button className="btn-outline" onClick={() => window.alert(`Contact patient: ${appointment.patientName}`)}>Message</button>
                        <button className="btn-outline" onClick={() => window.open(`/appointments#${appointment.id}`)}>Open</button>
                      </div>
                    </div>

                    <div className="visit-reason">
                      <strong>Reason for Visit</strong>
                      <p>{appointment.patientReason || '-'}</p>
                    </div>
                  </div>

                  {/* Doctor Info */}
                  <div className="info-section">
                    <h3>Doctor Information</h3>
                    <div className="info-grid">
                      <div className="info-item">
                        <span className="label">Specialty:</span>
                        <span className="value specialty-badge">{appointment.specialty}</span>
                      </div>
                      <div className="info-item">
                        <span className="label">Doctor:</span>
                        {editingId === appointment.id && editDoctorId ? (
                          <div className="edit-doctor-select">
                            <select 
                              value={editDoctorId} 
                              onChange={(e) => setEditDoctorId(parseInt(e.target.value))}
                              className="doctor-selector"
                            >
                              {(() => {
                                const key = getSpecialtyKey(appointment.specialty);
                                return doctors[key] && doctors[key].map(doc => (
                                  <option key={doc.id} value={doc.id}>{doc.name}</option>
                                ));
                              })() }
                            </select>
                            <button className="save-btn" onClick={() => handleSaveDoctor(appointment.id)}>Save</button>
                            <button className="cancel-btn" onClick={() => setEditingId(null)}>Cancel</button>
                          </div>
                        ) : (
                          <>
                            <span className="value">{appointment.doctorName}</span>
                            <button className="edit-btn" onClick={() => handleEditDoctor(appointment.id, appointment.doctorId)}>✏️ Edit</button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Appointment Timing */}
                  <div className="info-section">
                    <h3>Appointment Timing</h3>
                    <div className="info-grid">
                      <div className="info-item">
                        <span className="label">Date:</span>
                        <span className="value">{appointment.day}, {appointment.date}</span>
                      </div>
                      <div className="info-item">
                        <span className="label">Time:</span>
                        {editingId === appointment.id && editTime ? (
                          <div className="edit-time-select">
                            <select 
                              value={editTime} 
                              onChange={(e) => setEditTime(e.target.value)}
                              className="time-selector"
                            >
                              {timeSlots.map(slot => (
                                <option key={slot} value={slot}>{slot}</option>
                              ))}
                            </select>
                            <button className="save-btn" onClick={() => handleSaveTime(appointment.id)}>Save</button>
                            <button className="cancel-btn" onClick={() => setEditingId(null)}>Cancel</button>
                          </div>
                        ) : (
                          <>
                            <span className="value time-badge">{appointment.time}</span>
                            <button className="edit-btn" onClick={() => handleEditTime(appointment.id, appointment.time)}>🕐 Edit</button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Appointment Metadata */}
                  <div className="info-section metadata">
                    <div className="info-item">
                      <span className="label">Booked On:</span>
                      <span className="value">{appointment.bookedAt}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Appointment ID:</span>
                      <span className="value">{appointment.id}</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="card-actions">
                  <button 
                    className="cancel-appointment-btn"
                    onClick={() => handleCancelAppointment(appointment.id)}
                  >
                    ✕ Cancel Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No Appointments</h3>
            <p>You don't have any appointments yet. <a href="/appointments">Book your first appointment now!</a></p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
