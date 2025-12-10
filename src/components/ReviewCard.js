import React from 'react';
import { View, Text } from 'react-native';
import global from '../styles/global';
import StarRating from './StarRating';

const ReviewCard = ({ review, onEdit, onDelete, canModify }) => {
  return (
    <View style={[global.card]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontWeight: '700' }}>{review.userEmail}</Text>
        <Text style={{ color: '#888' }}>{review.date}</Text>
      </View>
      <StarRating rating={review.rating} />
      <Text style={{ marginTop: 8 }}>{review.comment}</Text>

      {canModify && (
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          <Text onPress={() => onEdit && onEdit(review)} style={{ marginRight: 16, color: '#007AFF' }}>Ред.</Text>
          <Text onPress={() => onDelete && onDelete(review)} style={{ color: '#ff3b30' }}>Удалить</Text>
        </View>
      )}
    </View>
  );
};

export default ReviewCard;