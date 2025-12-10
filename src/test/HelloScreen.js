// HelloScreen.js
import React from 'react';
import { ImageBackground, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const HelloScreen = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={{ uri: 'https://via.placeholder.com/300.png?text=Привет' }}
      style={styles.container}
    >
      <TouchableOpacity onPress={() => navigation.navigate('World')}>
        <Text style={styles.text}>Нажмите сюда!</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    color: 'white',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});

export default HelloScreen;