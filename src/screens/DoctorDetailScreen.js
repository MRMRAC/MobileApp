// import React, { useState } from 'react';
// import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
// import global from '../styles/global';
// import ReviewCard from '../components/ReviewCard';
// import RatingInput from '../components/RatingInput';
// import { useAuth } from '../auth/AuthContext';

// const DoctorDetailScreen = ({ doctor, onBack }) => {
//   const { currentUser } = useAuth();
//   const [localDoctor, setLocalDoctor] = useState(doctor);
//   const [adding, setAdding] = useState(false);
//   const [rating, setRating] = useState(5);
//   const [comment, setComment] = useState('');
//   const [date, setDate] = useState('');

//   // В этом прототипе отзывы хранятся в состоянии локального doctor только.
//   // Если нужно глобально — вынести в DataContext/App и сохранять.

//   const addReview = () => {
//     if (!currentUser) { alert('Только авторизованные пользователи могут оставлять отзывы'); return; }
//     const newReview = {
//       id: Date.now().toString(),
//       userId: currentUser.id,
//       userEmail: currentUser.email,
//       rating,
//       comment,
//       date: date || new Date().toISOString().slice(0,10)
//     };
//     const next = { ...localDoctor, reviews: [...(localDoctor.reviews || []), newReview] };
//     setLocalDoctor(next);
//     // обновляем рейтинг
//     const avg = next.reviews.reduce((s,r)=>s+r.rating,0)/next.reviews.length;
//     next.rating = Number(avg.toFixed(1));
//     setAdding(false);
//     setComment('');
//     setDate('');
//     Alert.alert('Готово', 'Отзыв добавлен');
//   };

//   const canModify = (rev) => currentUser && rev.userId === currentUser.id;

//   const deleteReview = (rev) => {
//     if (!canModify(rev)) return;
//     const nextReviews = localDoctor.reviews.filter(r => r.id !== rev.id);
//     setLocalDoctor({ ...localDoctor, reviews: nextReviews });
//   };

//   const editReview = (rev) => {
//     // простой inline edit: prompt-like (можно заменить модальным окном)
//     Alert.prompt(
//       'Редактировать отзыв',
//       'Комментарий',
//       [
//         { text: 'Отмена', style: 'cancel' },
//         {
//           text: 'Сохранить',
//           onPress: (text) => {
//             const nextReviews = localDoctor.reviews.map(r => r.id === rev.id ? { ...r, comment: text } : r);
//             setLocalDoctor({ ...localDoctor, reviews: nextReviews });
//           }
//         }
//       ],
//       'plain-text',
//       rev.comment
//     );
//   };

//   return (
//     <ScrollView style={global.container}>
//       <Text style={global.title}>{localDoctor.name}</Text>
//       <Text style={{ marginBottom: 6 }}>{localDoctor.specialty} · {localDoctor.experience} лет</Text>
//       <Text style={{ marginBottom: 12 }}>Рейтинг: {localDoctor.rating}</Text>
//       <Text style={{ marginBottom: 12 }}>{localDoctor.description}</Text>

//       <Text style={[global.title, { marginTop: 8 }]}>Отзывы</Text>

//       {(localDoctor.reviews || []).length === 0 && <Text>Пока нет отзывов</Text>}
//       {(localDoctor.reviews || []).map(r => (
//         <ReviewCard key={r.id} review={r} canModify={canModify(r)} onEdit={editReview} onDelete={deleteReview} />
//       ))}

//       {!adding ? (
//         <TouchableOpacity style={global.button} onPress={() => setAdding(true)}>
//           <Text style={global.buttonText}>Оставить отзыв</Text>
//         </TouchableOpacity>
//       ) : (
//         <View style={{ marginTop: 12 }}>
//           <Text style={{ marginBottom: 6 }}>Оценка</Text>
//           <RatingInput value={rating} onChange={setRating} />
//           <TextInput placeholder="Комментарий" style={global.input} value={comment} onChangeText={setComment} multiline />
//           <TextInput placeholder="Дата посещения (YYYY-MM-DD)" style={global.input} value={date} onChangeText={setDate} />
//           <TouchableOpacity style={global.button} onPress={addReview}><Text style={global.buttonText}>Добавить</Text></TouchableOpacity>
//           <TouchableOpacity style={[global.button, { backgroundColor: '#6c757d' }]} onPress={() => setAdding(false)}><Text style={global.buttonText}>Отмена</Text></TouchableOpacity>
//         </View>
//       )}

//       <TouchableOpacity style={[global.button, { marginTop: 12 }]} onPress={onBack}><Text style={global.buttonText}>Назад</Text></TouchableOpacity>
//     </ScrollView>
//   );
// };

// export default DoctorDetailScreen;
import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import global from '../styles/global';
import ReviewCard from '../components/ReviewCard';
import RatingInput from '../components/RatingInput';
import { useAuth } from '../auth/AuthContext';

import { doctors as initialDoctors } from '../data/doctors';
import { useReviews } from '../data/ReviewContext';

const DoctorDetailScreen = ({ doctor: doctorProp, onBack }) => {
  const { currentUser } = useAuth();
  const { getReviewsByDoctor, addReview, deleteReview, editReview } = useReviews();

  // find doctor by id in static list (ensure full data)
  const doctor = useMemo(() => {
    const d = initialDoctors.find(x => String(x.id) === String(doctorProp.id));
    return d || doctorProp;
  }, [doctorProp]);

  const doctorReviews = getReviewsByDoctor(doctor.id);

  const [adding, setAdding] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [date, setDate] = useState('');

  const handleAdd = async () => {
    if (!currentUser) { alert('Только авторизованные пользователи могут оставлять отзывы'); return; }
    await addReview({
      doctorId: doctor.id,
      userId: currentUser.id,
      userEmail: currentUser.email,
      rating,
      comment,
      date: date || new Date().toISOString().slice(0,10),
    });
    setAdding(false);
    setComment('');
    setDate('');
    Alert.alert('Готово', 'Отзыв добавлен');
  };

  const canModify = (rev) => currentUser && (rev.userId === currentUser.id || rev.userEmail === currentUser.email);

  const handleDelete = (rev) => {
    if (!canModify(rev)) return;
    Alert.alert('Подтвердите', 'Удалить отзыв?', [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Удалить', style: 'destructive', onPress: async () => {
        await deleteReview(rev.id);
      } }
    ]);
  };

  const handleEdit = (rev) => {
    if (!canModify(rev)) return;
    // Используем Alert.prompt (iOS) или простую замену для Android:
    if (Alert.prompt) {
      Alert.prompt(
        'Редактировать отзыв',
        'Комментарий',
        [
          { text: 'Отмена', style: 'cancel' },
          {
            text: 'Сохранить',
            onPress: async (text) => {
              await editReview(rev.id, { comment: text });
            }
          }
        ],
        'plain-text',
        rev.comment
      );
    } else {
      // fallback: простой prompt через setState + inline edit
      // здесь показываем простую последовательность: заменим коммент через prompt-like alert
      // Для простоты — используем prompt-подобный flow через state (быстрая реализация)
      Alert.alert('Редактировать', 'Введите новый комментарий в консоли/логике приложения.');
    }
  };

  return (
    <ScrollView style={global.container}>
      <Text style={global.title}>{doctor.name}</Text>
      <Text style={{ marginBottom: 6 }}>{doctor.specialty} · {doctor.experience} лет</Text>
      <Text style={{ marginBottom: 12 }}>Рейтинг: {doctorReviews.length ? (doctorReviews.reduce((s,r)=>s+r.rating,0)/doctorReviews.length).toFixed(1) : doctor.rating}</Text>
      <Text style={{ marginBottom: 12 }}>{doctor.description}</Text>

      <Text style={[global.title, { marginTop: 8 }]}>Отзывы</Text>

      {doctorReviews.length === 0 && <Text>Пока нет отзывов</Text>}
      {doctorReviews.map(r => (
        <ReviewCard key={r.id} review={r} canModify={canModify(r)} onEdit={handleEdit} onDelete={handleDelete} />
      ))}

      {!adding ? (
        <TouchableOpacity style={global.button} onPress={() => setAdding(true)}>
          <Text style={global.buttonText}>Оставить отзыв</Text>
        </TouchableOpacity>
      ) : (
        <View style={{ marginTop: 12 }}>
          <Text style={{ marginBottom: 6 }}>Оценка</Text>
          <RatingInput value={rating} onChange={setRating} />
          <TextInput placeholder="Комментарий" style={global.input} value={comment} onChangeText={setComment} multiline />
          <TextInput placeholder="Дата посещения (YYYY-MM-DD)" style={global.input} value={date} onChangeText={setDate} />
          <TouchableOpacity style={global.button} onPress={handleAdd}><Text style={global.buttonText}>Добавить</Text></TouchableOpacity>
          <TouchableOpacity style={[global.button, { backgroundColor: '#6c757d' }]} onPress={() => setAdding(false)}><Text style={global.buttonText}>Отмена</Text></TouchableOpacity>
        </View>
      )}

      <TouchableOpacity style={[global.button, { marginTop: 12 }]} onPress={onBack}><Text style={global.buttonText}>Назад</Text></TouchableOpacity>
    </ScrollView>
  );
};

export default DoctorDetailScreen;