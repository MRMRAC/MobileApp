// import React from 'react';
// import { FlatList } from 'react-native';
// import DoctorCard from './DoctorCard';

// const DoctorList = ({ doctors, onPressDoctor }) => {
//   const data = Array.isArray(doctors) ? doctors : [];
//   return (
//     <FlatList
//       data={data}
//       keyExtractor={item => String(item.id)}
//       renderItem={({ item }) => <DoctorCard doctor={item} onPress={onPressDoctor} />}
//     />
//   );
// };

// export default DoctorList;

import React from 'react';
import { FlatList } from 'react-native';
import DoctorCard from './DoctorCard';

const DoctorList = ({ doctors, onPressDoctor }) => {
  const data = Array.isArray(doctors) ? doctors : [];
  return (
    <FlatList
      data={data}
      keyExtractor={item => String(item.id)}
      renderItem={({ item }) => <DoctorCard doctor={item} onPress={onPressDoctor} />}
    />
  );
};

export default DoctorList;