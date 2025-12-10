import React, { useState } from 'react';
import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';

export default function AuthScreens() {
  const [screen, setScreen] = useState('login'); // 'login' | 'register'
  return screen === 'login'
    ? <LoginScreen onRegister={() => setScreen('register')} />
    : <RegisterScreen onLogin={() => setScreen('login')} />;
}
