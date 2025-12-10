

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