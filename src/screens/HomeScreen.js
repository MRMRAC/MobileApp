// import React, { useState, useEffect } from 'react';
// import { View, Text, TextInput, TouchableOpacity } from 'react-native';
// import global from '../styles/global';
// import { doctors as initialDoctors } from '../data/doctors';
// import DoctorList from '../components/DoctorList';

// const HomeScreen = ({ onDoctorPress, onProfilePress, onMyReviews }) => {
//   const [search, setSearch] = useState('');
//   const [doctors, setDoctors] = useState(initialDoctors);
//   const [specialtyFilter, setSpecialtyFilter] = useState('all');
//   const [sortBy, setSortBy] = useState('rating'); // rating, name, experience

//   useEffect(() => {
//     // recompute rating from reviews if needed
//     setDoctors(prev => prev.map(d => {
//       const avg = d.reviews && d.reviews.length ? (d.reviews.reduce((s,r)=>s+r.rating,0)/d.reviews.length) : d.rating;
//       return { ...d, rating: Number(avg.toFixed(1)) };
//     }));
//   }, []);

//   const filtered = doctors.filter(d => {
//     const q = search.toLowerCase();
//     const matchQ = d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q);
//     const matchSpec = specialtyFilter === 'all' ? true : d.specialty === specialtyFilter;
//     return matchQ && matchSpec;
//   }).sort((a,b) => {
//     if (sortBy === 'rating') return b.rating - a.rating;
//     if (sortBy === 'name') return a.name.localeCompare(b.name);
//     if (sortBy === 'experience') return b.experience - a.experience;
//     return 0;
//   });

//   const specialties = Array.from(new Set(doctors.map(d => d.specialty)));
//   return (
//     <View style={global.container}>
//       <Text style={global.title}>Врачи</Text>

//       <TextInput placeholder="Поиск по имени или специальности" style={global.input} value={search} onChangeText={setSearch} />

//       <View style={{ flexDirection: 'row', marginBottom: 8 }}>
//         <TouchableOpacity onPress={() => setSpecialtyFilter('all')} style={{ marginRight: 8 }}>
//           <Text>{specialtyFilter === 'all' ? '● ' : ''}Все</Text>
//         </TouchableOpacity>
//         {specialties.map(s => (
//           <TouchableOpacity key={s} onPress={() => setSpecialtyFilter(s)} style={{ marginRight: 8 }}>
//             <Text>{specialtyFilter === s ? '● ' : ''}{s}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       <View style={{ flexDirection: 'row', marginBottom: 12 }}>
//         <TouchableOpacity onPress={() => setSortBy('rating')} style={{ marginRight: 12 }}>
//           <Text style={{ fontWeight: sortBy === 'rating' ? '700' : '400' }}>Рейтинг</Text>
//         </TouchableOpacity>
//         <TouchableOpacity onPress={() => setSortBy('name')} style={{ marginRight: 12 }}>
//           <Text style={{ fontWeight: sortBy === 'name' ? '700' : '400' }}>Имя</Text>
//         </TouchableOpacity>
//         <TouchableOpacity onPress={() => setSortBy('experience')}>
//           <Text style={{ fontWeight: sortBy === 'experience' ? '700' : '400' }}>Опыт</Text>
//         </TouchableOpacity>
//       </View>

//       <DoctorList doctors={filtered} onPressDoctor={onDoctorPress} />

//       <TouchableOpacity style={global.button} onPress={onProfilePress}>
//         <Text style={global.buttonText}>Профиль</Text>
//       </TouchableOpacity>
//       <TouchableOpacity style={[global.button, { backgroundColor: '#6c757d' }]} onPress={onMyReviews}>
//         <Text style={global.buttonText}>Мои отзывы</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default HomeScreen;

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import global from '../styles/global';
import { doctors as initialDoctors } from '../data/doctors';
import DoctorList from '../components/DoctorList';
import { useReviews } from '../data/ReviewContext';

const HomeScreen = ({ onDoctorPress, onProfilePress, onMyReviews }) => {
  const [search, setSearch] = useState('');
  const [doctors, setDoctors] = useState(initialDoctors);
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rating'); // rating, name, experience
  const { reviews } = useReviews();

  useEffect(() => {
    // recompute rating from global reviews
    const mapped = initialDoctors.map(d => {
      const r = reviews.filter(rv => String(rv.doctorId) === String(d.id));
      const avg = r.length ? (r.reduce((s, x) => s + Number(x.rating), 0) / r.length) : d.rating;
      return { ...d, rating: Number((avg || 0).toFixed(1)) };
    });
    setDoctors(mapped);
  }, [reviews]);

  const filtered = doctors.filter(d => {
    const q = search.toLowerCase();
    const matchQ = d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q);
    const matchSpec = specialtyFilter === 'all' ? true : d.specialty === specialtyFilter;
    return matchQ && matchSpec;
  }).sort((a,b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'experience') return b.experience - a.experience;
    return 0;
  });

  const specialties = Array.from(new Set(doctors.map(d => d.specialty)));
  return (
    <View style={global.container}>
      <Text style={global.title}>Врачи</Text>

      <TextInput placeholder="Поиск по имени или специальности" style={global.input} value={search} onChangeText={setSearch} />

      <View style={{ flexDirection: 'row', marginBottom: 8 }}>
        <TouchableOpacity onPress={() => setSpecialtyFilter('all')} style={{ marginRight: 8 }}>
          <Text>{specialtyFilter === 'all' ? '● ' : ''}Все</Text>
        </TouchableOpacity>
        {specialties.map(s => (
          <TouchableOpacity key={s} onPress={() => setSpecialtyFilter(s)} style={{ marginRight: 8 }}>
            <Text>{specialtyFilter === s ? '● ' : ''}{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ flexDirection: 'row', marginBottom: 12 }}>
        <TouchableOpacity onPress={() => setSortBy('rating')} style={{ marginRight: 12 }}>
          <Text style={{ fontWeight: sortBy === 'rating' ? '700' : '400' }}>Рейтинг</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSortBy('name')} style={{ marginRight: 12 }}>
          <Text style={{ fontWeight: sortBy === 'name' ? '700' : '400' }}>Имя</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSortBy('experience')}>
          <Text style={{ fontWeight: sortBy === 'experience' ? '700' : '400' }}>Опыт</Text>
        </TouchableOpacity>
      </View>

      <DoctorList doctors={filtered} onPressDoctor={onDoctorPress} />

      <View style={{ flexDirection: 'row', marginTop: 16 }}>
        <TouchableOpacity style={[global.button, { flex: 1, marginRight: 8 }]} onPress={onProfilePress}>
          <Text style={global.buttonText}>Профиль</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[global.button, { flex: 1 }]} onPress={onMyReviews}>
          <Text style={global.buttonText}>Мои отзывы</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeScreen;