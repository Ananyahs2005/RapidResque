import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { LandingPage } from './components/LandingPage';
import { AmbulanceLogin } from './components/AmbulanceLogin';
import { HospitalLogin } from './components/HospitalLogin';
import { AmbulanceDashboard } from './components/AmbulanceDashboard';
import { HospitalDashboard } from './components/HospitalDashboard';

export type UserType = 'ambulance' | 'hospital' | null;

export interface User {
  id: string;
  name: string;
  type: UserType;
  unitId?: string; // For ambulance
  hospitalName?: string; // For hospital
}

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'ambulance-login' | 'hospital-login' | 'ambulance-dashboard' | 'hospital-dashboard'>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      if (user.type === 'ambulance') {
        setCurrentPage('ambulance-dashboard');
      } else if (user.type === 'hospital') {
        setCurrentPage('hospital-dashboard');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setCurrentPage('landing');
  };

  const handleAmbulanceLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    setCurrentPage('ambulance-dashboard');
  };

  const handleHospitalLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    setCurrentPage('hospital-dashboard');
  };

  return (
    <>
      <Toaster position="top-right" richColors />
      <div className="min-h-screen bg-slate-50">
        {currentPage === 'landing' && (
        <LandingPage
          onSelectAmbulance={() => setCurrentPage('ambulance-login')}
          onSelectHospital={() => setCurrentPage('hospital-login')}
        />
      )}
      
      {currentPage === 'ambulance-login' && (
        <AmbulanceLogin
          onLogin={handleAmbulanceLogin}
          onBack={() => setCurrentPage('landing')}
        />
      )}
      
      {currentPage === 'hospital-login' && (
        <HospitalLogin
          onLogin={handleHospitalLogin}
          onBack={() => setCurrentPage('landing')}
        />
      )}
      
      {currentPage === 'ambulance-dashboard' && currentUser && (
        <AmbulanceDashboard
          user={currentUser}
          onLogout={handleLogout}
        />
      )}
      
      {currentPage === 'hospital-dashboard' && currentUser && (
        <HospitalDashboard
          user={currentUser}
          onLogout={handleLogout}
        />
      )}
      </div>
    </>
  );
}

export default App;
