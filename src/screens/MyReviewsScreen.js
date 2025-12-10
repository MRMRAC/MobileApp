
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import global from '../styles/global';
import { useAuth } from '../auth/AuthContext';
import { useReviews } from '../data/ReviewContext';


import { doctors as initialDoctors } from '../data/doctors';

const MyReviewsScreen = ({ onBack, onOpenDoctor }) => {
  const { currentUser } = useAuth();
  const { getReviewsByUser, deleteReview } = useReviews();

  const mine = getReviewsByUser(currentUser?.id, currentUser?.email).map(r => {
    const doc = initialDoctors.find(d => String(d.id) === String(r.doctorId));
    return { ...r, doctorName: doc ? doc.name : ('Доктор ' + r.doctorId) };
  });

  const handleDelete = (r) => {
    Alert.alert('Подтвердите', 'Удалить отзыв?', [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Удалить', style: 'destructive', onPress: async () => { await deleteReview(r.id); } }
    ]);
  };

  return (
    <ScrollView style={global.container}>
      <Text style={global.title}>Мои отзывы</Text>
      {mine.length === 0 && <Text>Пока нет отзывов</Text>}
      {mine.map(r => (
        <View key={r.id} style={global.card}>
          <Text style={{ fontWeight: '700' }}>{r.doctorName}</Text>
          <Text>{r.comment}</Text>
          <Text style={{ color: '#666', marginTop: 6 }}>{r.date} · {r.rating}★</Text>
          <View style={{ flexDirection: 'row', marginTop: 8 }}>
            <TouchableOpacity onPress={() => onOpenDoctor && onOpenDoctor({ id: r.doctorId, name: r.doctorName })}>
              <Text style={{ color: '#007AFF', marginRight: 16 }}>Перейти к врачу</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(r)}>
              <Text style={{ color: '#ff3b30' }}>Удалить</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <TouchableOpacity style={[global.button, { marginTop: 12 }]} onPress={onBack}><Text style={global.buttonText}>Назад</Text></TouchableOpacity>
    </ScrollView>
  );
};

export default MyReviewsScreen;