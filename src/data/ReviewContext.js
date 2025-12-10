// import React, { createContext, useContext, useEffect, useState } from 'react';
// import AsyncStorage from "@react-native-async-storage/async-storage";

// const ReviewContext = createContext();
// export const useReviews = () => useContext(ReviewContext);

// export const ReviewProvider = ({ children }) => {
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Загружаем отзывы из памяти
//   useEffect(() => {
//     (async () => {
//       try {
//         const saved = await AsyncStorage.getItem("REVIEWS");
//         if (saved) setReviews(JSON.parse(saved));
//       } catch (e) {
//         console.log("Ошибка загрузки отзывов:", e);
//       }
//       setLoading(false);
//     })();
//   }, []);

//   // Сохраняем отзывы каждый раз при изменении
//   useEffect(() => {
//     AsyncStorage.setItem("REVIEWS", JSON.stringify(reviews));
//   }, [reviews]);

//   // Добавить отзыв
//   const addReview = (doctorId, userEmail, rating, comment) => {
//     const newReview = {
//       id: Date.now().toString(),
//       doctorId,
//       user: userEmail,
//       rating,
//       comment,
//       date: new Date().toISOString(),
//     };

//     setReviews(prev => [...prev, newReview]);
//   };

//   // Удаление отзыва
//   const deleteReview = (reviewId) => {
//     setReviews(prev => prev.filter(r => r.id !== reviewId));
//   };

//   // Редактирование
//   const editReview = (reviewId, data) => {
//     setReviews(prev =>
//       prev.map(r => r.id === reviewId ? { ...r, ...data } : r)
//     );
//   };

//   // Получение отзывов для конкретного врача
//   const getReviewsForDoctor = (doctorId) =>
//     reviews.filter(r => r.doctorId === doctorId);

//   // Получение отзывов пользователя
//   const getUserReviews = (email) =>
//     reviews.filter(r => r.user === email);

//   return (
//     <ReviewContext.Provider value={{
//       loading,
//       reviews,
//       addReview,
//       deleteReview,
//       editReview,
//       getReviewsForDoctor,
//       getUserReviews,
//     }}>
//       {children}
//     </ReviewContext.Provider>
//   );
// };

import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ReviewsContext = createContext();

const REVIEWS_KEY = 'reviews';

export const ReviewsProvider = ({ children }) => {
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(REVIEWS_KEY);
        if (!mounted) return;
        if (raw) setReviews(JSON.parse(raw));
      } catch (e) {
        console.warn('Failed to load reviews', e);
      } finally {
        if (mounted) setLoadingReviews(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const persist = async (next) => {
    setReviews(next);
    try {
      await AsyncStorage.setItem(REVIEWS_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn('Failed to save reviews', e);
    }
  };

  const addReview = async ({ doctorId, userId, userEmail, rating, comment, date }) => {
    const newReview = {
      id: Date.now().toString(),
      doctorId: String(doctorId),
      userId: userId || null,
      userEmail: userEmail || 'unknown',
      rating: Number(rating) || 0,
      comment: comment || '',
      date: date || new Date().toISOString().slice(0, 10),
    };
    const next = [...reviews, newReview];
    await persist(next);
    return newReview;
  };

  const deleteReview = async (id) => {
    const next = reviews.filter(r => r.id !== id);
    await persist(next);
  };

  const editReview = async (id, patch) => {
    const next = reviews.map(r => r.id === id ? { ...r, ...patch } : r);
    await persist(next);
    return next.find(r => r.id === id);
  };

  const getReviewsByDoctor = (doctorId) => {
    return reviews.filter(r => String(r.doctorId) === String(doctorId));
  };

  const getReviewsByUser = (userId, userEmail) => {
    if (userId) return reviews.filter(r => r.userId === userId);
    if (userEmail) return reviews.filter(r => r.userEmail === userEmail);
    return [];
  };

  return (
    <ReviewsContext.Provider value={{
      loadingReviews,
      reviews,
      addReview,
      deleteReview,
      editReview,
      getReviewsByDoctor,
      getReviewsByUser,
    }}>
      {children}
    </ReviewsContext.Provider>
  );
};

export const useReviews = () => useContext(ReviewsContext);