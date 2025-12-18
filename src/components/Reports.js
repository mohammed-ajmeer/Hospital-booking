import React, { useState, useEffect } from 'react';
import './Reports.css';

const Reports = () => {
  const [appointments, setAppointments] = useState([]);
  const [filterSpecialty, setFilterSpecialty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Load appointments from localStorage
    const savedAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    setAppointments(savedAppointments.sort((a, b) => b.id - a.id)); // Sort by newest first
  }, []);

  // Filter appointments
  const filteredAppointments = appointments.filter(appointment => {
    const aptSpecialty = appointment.specialty || '';
    const aptPatient = appointment.patientName || '';
    const aptDoctor = appointment.doctorName || '';
    const matchesSpecialty = filterSpecialty === 'all' || aptSpecialty.toLowerCase() === filterSpecialty.toLowerCase();
    const q = searchQuery.toLowerCase();
    const matchesSearch = aptPatient.toLowerCase().includes(q) || aptDoctor.toLowerCase().includes(q);
    return matchesSpecialty && matchesSearch;
  });

  const specialties = [
    'all',
    'Cardiology',
    'Pulmonology',
    'Orthopedics',
    'Neurology',
    'Gastroenterology',
    'Dermatology'
  ];

  const handleDeleteAppointment = (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      const updatedAppointments = appointments.filter(apt => apt.id !== id);
      setAppointments(updatedAppointments);
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all appointments? This action cannot be undone.')) {
      setAppointments([]);
      localStorage.removeItem('appointments');
    }
  };

  return (
    <div className="reports-container">
      {/* Hero Section */}
      <section className="reports-hero">
        <div className="reports-hero-content">
          <h1>Appointment Reports</h1>
          <p>View and manage your booked appointments</p>
        </div>
      </section>

      {/* Reports Content */}
      <section className="reports-content">
        {appointments.length > 0 ? (
          <>
            {/* Filter and Search Section */}
            <div className="reports-controls">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search by patient name or doctor name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                <span className="search-icon">🔍</span>
              </div>

              <div className="filter-box">
                <label htmlFor="specialty-filter">Filter by Specialty:</label>
                <select
                  id="specialty-filter"
                  value={filterSpecialty}
                  onChange={(e) => setFilterSpecialty(e.target.value)}
                  className="specialty-filter"
                >
                  {specialties.map(specialty => (
                    <option key={specialty} value={specialty}>
                      {specialty === 'all' ? 'All Specialties' : specialty}
                    </option>
                  ))}
                </select>
              </div>

              <button className="clear-button" onClick={handleClearAll}>
                🗑️ Clear All
              </button>
            </div>

            {/* Stats */}
            <div className="reports-stats">
              <div className="stat-card">
                <div className="stat-number">{appointments.length}</div>
                <div className="stat-label">Total Appointments</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{filteredAppointments.length}</div>
                <div className="stat-label">Filtered Results</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">
                  {appointments.length > 0 ? 
                    [...new Set(appointments.map(apt => apt.specialty))].length 
                    : 0}
                </div>
                <div className="stat-label">Specialties</div>
              </div>
            </div>

            {/* Appointments Table */}
            {filteredAppointments.length > 0 ? (
              <div className="appointments-table-wrapper">
                <table className="appointments-table">
                  <thead>
                    <tr>
                      <th>Patient Name</th>
                      <th>Age</th>
                      <th>Doctor</th>
                      <th>Specialty</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Reason</th>
                      <th>Booked On</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.map(appointment => (
                      <tr key={appointment.id} className="appointment-row">
                        <td className="patient-name-cell">
                              <div className="patient-avatar">👤</div>
                              {appointment.patientName || 'Unknown'}
                        </td>
                        <td>{appointment.patientAge || '-'}</td>
                        <td>{appointment.doctorName || '-'}</td>
                        <td>
                          <span className="specialty-badge">{appointment.specialty}</span>
                        </td>
                        <td>
                          <div className="date-cell">
                            {appointment.day || '-'}, {appointment.date || '-'}
                          </div>
                        </td>
                        <td>
                          <span className="time-badge">{appointment.time}</span>
                        </td>
                        <td>
                          <div className="reason-cell">{appointment.patientReason || '-'}</div>
                        </td>
                        <td className="booked-date">{appointment.bookedAt || '-'}</td>
                        <td className="action-cell">
                          <button
                            className="delete-button"
                            onClick={() => handleDeleteAppointment(appointment.id)}
                            title="Delete appointment"
                          >
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="no-results">
                <p>No appointments found matching your criteria.</p>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h2>No Appointments Yet</h2>
            <p>You haven't booked any appointments yet. Start booking now to see them here!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Reports;
