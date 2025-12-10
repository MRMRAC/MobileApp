import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import global from '../styles/global';
import { useAuth } from '../auth/AuthContext';

const LoginScreen = ({ onRegister }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const doLogin = async () => {
    const res = await login(email.trim(), password);
    if (!res.ok) alert(res.message || 'Ошибка входа');
    // при успешном входе Root автоматически переключит на MainApp
  };

  return (
    <View style={global.container}>
      <Text style={global.title}>Вход</Text>
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" style={global.input} autoCapitalize="none" keyboardType="email-address" />
      <TextInput value={password} onChangeText={setPassword} placeholder="Пароль" style={global.input} secureTextEntry />
      <TouchableOpacity style={global.button} onPress={doLogin}>
        <Text style={global.buttonText}>Войти</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ marginTop: 12 }} onPress={onRegister}>
        <Text>Нет аккаунта? Зарегистрироваться</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;