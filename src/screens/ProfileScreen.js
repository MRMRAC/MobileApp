import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import global from '../styles/global';
import { useAuth } from '../auth/AuthContext';

const ProfileScreen = ({ onBack, onLogout }) => {
  const { currentUser } = useAuth();

  return (
    <View style={global.container}>
      <Text style={global.title}>Профиль</Text>
      <Text>Email: {currentUser?.email}</Text>
      <TouchableOpacity style={global.button} onPress={onBack}><Text style={global.buttonText}>Назад</Text></TouchableOpacity>
      <TouchableOpacity style={[global.button, { backgroundColor: '#ff3b30' }]} onPress={onLogout}><Text style={global.buttonText}>Выйти</Text></TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;