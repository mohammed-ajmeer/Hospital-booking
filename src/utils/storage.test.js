import { setDoctors, getDoctors, setTimeSlots, getTimeSlots, setDiseases, getDiseases, resetDoctors, resetAll, DEFAULT_DOCTORS } from './storage';

describe('storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('setDoctors stores data and dispatches event', () => {
    const listener = jest.fn();
    window.addEventListener('dataChanged', listener);

    const doctors = { test: [{ id: 999, name: 'Dr. Test' }] };
    setDoctors(doctors);

    expect(JSON.parse(localStorage.getItem('doctors'))).toEqual(doctors);
    // event dispatched
    expect(listener).toHaveBeenCalled();

    window.removeEventListener('dataChanged', listener);
  });

  test('setTimeSlots and setDiseases store data and dispatch events', () => {
    const listener = jest.fn();
    window.addEventListener('dataChanged', listener);

    const times = ['05:00 PM'];
    setTimeSlots(times);
    expect(getTimeSlots()).toEqual(times);

    const diseases = ['TestDisease'];
    setDiseases(diseases);
    expect(getDiseases()).toEqual(diseases);

    expect(listener).toHaveBeenCalled();
    window.removeEventListener('dataChanged', listener);
  });

  test('resetDoctors will restore defaults', () => {
    const custom = { test: [{ id: 999, name: 'Dr. Test' }] };
    setDoctors(custom);
    expect(getDoctors()).toEqual(custom);
    resetDoctors();
    expect(getDoctors()).toEqual(DEFAULT_DOCTORS);
  });
});
