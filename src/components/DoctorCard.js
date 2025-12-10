// import React from 'react';
// import { View, Text, Image, TouchableOpacity } from 'react-native';
// import global from '../styles/global';
// import StarRating from './StarRating';

// const DoctorCard = ({ doctor, onPress }) => {
//   const avatar = doctor.avatar ? doctor.avatar : require('../assets/placeholder-avatar.png');
//   return (
//     <TouchableOpacity onPress={() => onPress && onPress(doctor)}>
//       <View style={[global.card, { flexDirection: 'row', alignItems: 'center' }]}>
//         <Image source={avatar} style={{ width: 64, height: 64, borderRadius: 32, marginRight: 12 }} />
//         <View style={{ flex: 1 }}>
//           <Text style={{ fontWeight: '700', fontSize: 16 }}>{doctor.name}</Text>
//           <Text style={{ color: '#666', marginVertical: 4 }}>{doctor.specialty} · {Number(doctor.experience) || 0} лет</Text>
//           <StarRating rating={doctor.rating || 0} />
//         </View>
//       </View>
//     </TouchableOpacity>
//   );
// };

// export default DoctorCard;

import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import global from '../styles/global';
import StarRating from './StarRating';

const DoctorCard = ({ doctor, onPress }) => {
  const avatar = doctor.avatar ? doctor.avatar : require('../assets/placeholder-avatar.png');
  return (
    <TouchableOpacity onPress={() => onPress && onPress(doctor)}>
      <View style={[global.card, { flexDirection: 'row', alignItems: 'center' }]}>
        <Image source={avatar} style={{ width: 64, height: 64, borderRadius: 32, marginRight: 12 }} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: '700', fontSize: 16 }}>{doctor.name}</Text>
          <Text style={{ color: '#666', marginVertical: 4 }}>{doctor.specialty} · {Number(doctor.experience) || 0} лет</Text>
          <StarRating rating={doctor.rating || 0} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default DoctorCard;