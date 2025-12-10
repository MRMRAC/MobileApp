// WorldScreen.js
import React from 'react';
import { ImageBackground, StyleSheet, Text } from 'react-native';

const WorldScreen = () => {
  return (
    <ImageBackground
      source={{ uri: 'https://via.placeholder.com/300.png?text=Мир' }}
      style={styles.container}
    >
      <Text style={styles.text}>Добро пожаловать в Мир!</Text>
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

export default WorldScreen;