import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Загрузка users и currentUser из AsyncStorage при старте
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const u = await AsyncStorage.getItem('users');
        const cu = await AsyncStorage.getItem('currentUser');
        if (!mounted) return;
        if (u) setUsers(JSON.parse(u));
        if (cu) setCurrentUser(JSON.parse(cu));
      } catch (e) {
        console.warn('Auth load error', e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const persistUsers = async (nextUsers) => {
    setUsers(nextUsers);
    try { await AsyncStorage.setItem('users', JSON.stringify(nextUsers)); } catch (e) { console.warn(e); }
  };

  const persistCurrentUser = async (user) => {
    setCurrentUser(user);
    try {
      if (user) await AsyncStorage.setItem('currentUser', JSON.stringify(user));
      else await AsyncStorage.removeItem('currentUser');
    } catch (e) { console.warn(e); }
  };

  const register = async (email, password) => {
    if (!email || !password) return { ok: false, message: 'Email и пароль обязательны' };
    const exists = users.some(u => u.email === email.toLowerCase());
    if (exists) return { ok: false, message: 'Пользователь уже существует' };
    const newUser = {
      id: Date.now().toString(),
      email: email.toLowerCase(),
      password,
      avatar: null,
    };
    const next = [...users, newUser];
    await persistUsers(next);
    await persistCurrentUser(newUser);
    return { ok: true };
  };

  const login = async (email, password) => {
    if (!email || !password) return { ok: false, message: 'Email и пароль обязательны' };
    const user = users.find(u => u.email === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, message: 'Неверный email или пароль' };
    await persistCurrentUser(user);
    return { ok: true };
  };

  const logout = async () => {
    await persistCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ loading, users, currentUser, register, login, logout, setUsers, setCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);