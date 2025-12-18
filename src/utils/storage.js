// Utility functions to manage persistent lists in localStorage
export const DEFAULT_DOCTORS = {
  cardiology: [
    { id: 1, name: 'Dr. Rajesh Kumar', specialty: 'Cardiology', experience: '15 years', rating: 4.9, photo: '/images/male1_img.jpg' },
    { id: 2, name: 'Dr. Priya Singh', specialty: 'Cardiology', experience: '12 years', rating: 4.8, photo: '/images/female1_img.jpg' },
    { id: 3, name: 'Dr. Arjun Patel', specialty: 'Cardiology', experience: '18 years', rating: 4.9, photo: '/images/male2_img.jpg' }
  ],
  pulmonology: [
    { id: 4, name: 'Dr. Ananya Desai', specialty: 'Pulmonology', experience: '10 years', rating: 4.7, photo: '/images/female2_img.jpg' },
    { id: 5, name: 'Dr. Vikram Sharma', specialty: 'Pulmonology', experience: '14 years', rating: 4.8, photo: '/images/male3_img.jpg' },
    { id: 6, name: 'Dr. Neha Gupta', specialty: 'Pulmonology', experience: '11 years', rating: 4.7, photo: '/images/female3_img.jpg' }
  ],
  orthopedics: [
    { id: 7, name: 'Dr. Suresh Nair', specialty: 'Orthopedics', experience: '16 years', rating: 4.9, photo: '/images/male4_img.jpg' },
    { id: 8, name: 'Dr. Meera Reddy', specialty: 'Orthopedics', experience: '13 years', rating: 4.8, photo: '/images/female4_img.jpg' },
    { id: 9, name: 'Dr. Arun Verma', specialty: 'Orthopedics', experience: '12 years', rating: 4.7, photo: '/images/male1_img.jpg' }
  ],
  neurology: [
    { id: 10, name: 'Dr. Divya Iyer', specialty: 'Neurology', experience: '14 years', rating: 4.8, photo: '/images/female1_img.jpg' },
    { id: 11, name: 'Dr. Ravi Kumar', specialty: 'Neurology', experience: '17 years', rating: 4.9, photo: '/images/male2_img.jpg' },
    { id: 12, name: 'Dr. Sneha Bhatt', specialty: 'Neurology', experience: '11 years', rating: 4.7, photo: '/images/female3_img.jpg' }
  ],
  gastro: [
    { id: 13, name: 'Dr. Rohit Singh', specialty: 'Gastroenterology', experience: '13 years', rating: 4.8, photo: '/images/male3_img.jpg' },
    { id: 14, name: 'Dr. Anjali Menon', specialty: 'Gastroenterology', experience: '15 years', rating: 4.9, photo: '/images/female4_img.jpg' },
    { id: 15, name: 'Dr. Sanjay Bhat', specialty: 'Gastroenterology', experience: '12 years', rating: 4.7, photo: '/images/male3_img.jpg' }
  ],
  dermatology: [
    { id: 16, name: 'Dr. Kavya Nambiar', specialty: 'Dermatology', experience: '11 years', rating: 4.8, photo: '/images/male1_img.jpg' },
    { id: 17, name: 'Dr. Arjun Singh', specialty: 'Dermatology', experience: '14 years', rating: 4.9, photo: '/images/male3_img.jpg' },
    { id: 18, name: 'Dr. Priya Chopra', specialty: 'Dermatology', experience: '10 years', rating: 4.7, photo: '/images/female3_img.jpg' }
  ]
};

export const DEFAULT_TIMES = [
  '09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','02:00 PM','02:30 PM','03:00 PM','03:30 PM','04:00 PM','04:30 PM'
];

export const DEFAULT_DISEASES = ['Fever','Cold & Cough','Headache','Back Pain','Skin Rash','Stomach Pain'];

export const getDoctors = () => JSON.parse(localStorage.getItem('doctors')) || DEFAULT_DOCTORS;
export const setDoctors = (doctors) => {
  localStorage.setItem('doctors', JSON.stringify(doctors));
  // notify other components in same window
  try { window.dispatchEvent(new CustomEvent('dataChanged', { detail: { type: 'doctors' } })); } catch(e){}
};
export const resetDoctors = () => setDoctors(DEFAULT_DOCTORS);

export const getTimeSlots = () => JSON.parse(localStorage.getItem('timeSlots')) || DEFAULT_TIMES;
export const setTimeSlots = (times) => {
  localStorage.setItem('timeSlots', JSON.stringify(times));
  try { window.dispatchEvent(new CustomEvent('dataChanged', { detail: { type: 'timeSlots' } })); } catch(e){}
};
export const resetTimeSlots = () => setTimeSlots(DEFAULT_TIMES);

export const getDiseases = () => JSON.parse(localStorage.getItem('diseases')) || DEFAULT_DISEASES;
export const setDiseases = (diseases) => {
  localStorage.setItem('diseases', JSON.stringify(diseases));
  try { window.dispatchEvent(new CustomEvent('dataChanged', { detail: { type: 'diseases' } })); } catch(e){}
};
export const resetDiseases = () => setDiseases(DEFAULT_DISEASES);

export const resetAll = () => {
  resetDoctors();
  resetTimeSlots();
  resetDiseases();
};

// Expose a simple reset helper in development for debugging via the browser console
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  try {
    window.__resetAppStorage = resetAll;
    window.__resetDoctors = resetDoctors;
    window.__resetTimeSlots = resetTimeSlots;
    window.__resetDiseases = resetDiseases;
  } catch(e){}
}
