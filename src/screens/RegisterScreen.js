import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import global from '../styles/global';
import { useAuth } from '../auth/AuthContext';

const RegisterScreen = ({ onLogin }) => {
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const doRegister = async () => {
    if (!email || !password) { alert('Заполните поля'); return; }
    if (password !== confirmPassword) { alert('Пароли не совпадают'); return; }
    const res = await register(email.trim(), password);
    if (!res.ok) alert(res.message || 'Ошибка регистрации');
    // при успешной регистрации Root переключит на MainApp
  };

  return (
    <View style={global.container}>
      <Text style={global.title}>Регистрация</Text>
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" style={global.input} keyboardType="email-address" autoCapitalize="none" />
      <TextInput value={password} onChangeText={setPassword} placeholder="Пароль" style={global.input} secureTextEntry />
      <TextInput value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Подтвердите пароль" style={global.input} secureTextEntry />
      <TouchableOpacity style={global.button} onPress={doRegister}>
        <Text style={global.buttonText}>Зарегистрироваться</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ marginTop: 12 }} onPress={onLogin}>
        <Text>Уже есть аккаунт? Войти</Text>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterScreen;