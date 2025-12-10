import React, { useState } from 'react';
import HomeScreen from './HomeScreen';
import DoctorDetailScreen from './DoctorDetailScreen';
import ProfileScreen from './ProfileScreen';
import MyReviewsScreen from './MyReviewsScreen';
import { useAuth } from '../auth/AuthContext';

export default function MainApp() {
  const [screen, setScreen] = useState('home'); // 'home'|'doctor'|'profile'|'myreviews'
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const { logout } = useAuth();

  const goDoctor = (doctor) => { setSelectedDoctor(doctor); setScreen('doctor'); };
  const goHome = () => { setSelectedDoctor(null); setScreen('home'); };

  return (
    <>
      {screen === 'home' && <HomeScreen onDoctorPress={goDoctor} onProfilePress={() => setScreen('profile')} onMyReviews={() => setScreen('myreviews')} />}
      {screen === 'doctor' && selectedDoctor && <DoctorDetailScreen doctor={selectedDoctor} onBack={goHome} />}
      {screen === 'profile' && <ProfileScreen onBack={goHome} onLogout={logout} />}
      {screen === 'myreviews' && <MyReviewsScreen onBack={goHome} onOpenDoctor={goDoctor} />}
    </>
  );
}