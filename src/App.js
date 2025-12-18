import './App.css';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import About from './components/About';
import Appointments from './components/Appointments';
import Reports from './components/Reports';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import Dashboard from './components/Dashboard';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const ADMIN_EMAIL = 'ajeeajmeer76@gmail.com';
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <ErrorBoundary>
          {user ? (
            <>
              <Navbar userName={user.fullName} userEmail={user.email} onLogout={handleLogout} />
              <Routes>
                <Route path="/" element={<HomePage userName={user.fullName} />} />
                <Route path="/about" element={<About />} />
                <Route path="/appointments" element={<Appointments userEmail={user.email} />} />
                <Route
                  path="/dashboard"
                  element={user.email === ADMIN_EMAIL ? <Dashboard userEmail={user.email} /> : <Navigate to="/appointments" replace />}
                />
                <Route path="/reports" element={user.email === ADMIN_EMAIL ? <Reports /> : <Navigate to="/appointments" replace />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route
                  path="*"
                  element={<Navigate to={user.email === ADMIN_EMAIL ? '/dashboard' : '/appointments'} replace />}
                />
              </Routes>
            </>
          ) : (
            <Routes>
              <Route 
                path="/" 
                element={
                  <Login 
                    onLoginSuccess={handleLoginSuccess}
                    toast={toast} 
                  />
                } 
              />
              <Route 
                path="/signup" 
                element={
                  <SignUp 
                    toast={toast} 
                  />
                } 
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </ErrorBoundary>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </Router>
  );
}

export default App;
