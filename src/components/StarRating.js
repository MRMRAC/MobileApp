import React from 'react';
import { View, Text } from 'react-native';

const StarRating = ({ rating }) => {
  const r = Number(rating) || 0;
  const full = Math.floor(r);
  const half = r - full >= 0.5;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {[...Array(full)].map((_, i) => <Text key={i}>⭐</Text>)}
      {half && <Text>⭐</Text>}
      <Text style={{ marginLeft: 6, color: '#333' }}>({r.toFixed(1)})</Text>
    </View>
  );
};

export default StarRating;