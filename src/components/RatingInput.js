import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const RatingInput = ({ value = 0, onChange }) => {
  const stars = [1,2,3,4,5];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {stars.map(s => (
        <TouchableOpacity key={s} onPress={() => onChange && onChange(s)}>
          <Text style={{ fontSize: 24 }}>{s <= value ? '★' : '☆'}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default RatingInput;