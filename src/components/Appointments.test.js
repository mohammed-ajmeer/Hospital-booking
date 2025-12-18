import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import Appointments from './Appointments';
import { setDoctors } from '../utils/storage';

describe('Appointments react to storage changes', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('shows newly added doctor after dataChanged event', async () => {
    // initial render
    render(<Appointments userEmail="test@example.com" />);

    // Navigate to step 2 by simulating specialty selection
    const cardiologyElems = screen.getAllByText(/Cardiology/i);
    const cardiologyCard = cardiologyElems.find(el => el.closest('.specialty-card'));
    expect(cardiologyCard).toBeTruthy();
    fireEvent.click(cardiologyCard);

    // Add a new doctor to storage and dispatch event
    await act(async () => {
      setDoctors({ cardiology: [{ id: 5000, name: 'Dr. New Doc', specialty: 'Cardiology' }] });
      window.dispatchEvent(new CustomEvent('dataChanged', { detail: { type: 'doctors' } }));
    });

    // Move to Step 2 should show doctor list including new doctor
    const doctor = await screen.findByText(/Dr. New Doc/i);
    expect(doctor).toBeInTheDocument();
  });
});
