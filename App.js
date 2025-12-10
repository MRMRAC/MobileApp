// import React from 'react';
// import { AuthProvider, useAuth } from './src/auth/AuthContext';
// import AuthScreens from './src/screens/AuthScreens';
// import MainApp from './src/screens/MainApp';
// import { View, ActivityIndicator } from 'react-native';

// function Root() {
//   const { loading, currentUser } = useAuth();
//   if (loading) {
//     return (
//       <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
//         <ActivityIndicator size="large" />
//       </View>
//     );
//   }
//   return currentUser ? <MainApp /> : <AuthScreens />;
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <Root />
//     </AuthProvider>
//   );
// }

import React from 'react';
import { AuthProvider } from './src/auth/AuthContext';
import { ReviewsProvider } from './src/data/ReviewContext';
import AuthScreens from './src/screens/AuthScreens';
import MainApp from './src/screens/MainApp';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from './src/auth/AuthContext';

function Root() {
  const { loading, currentUser } = useAuth();
  if (loading) {
    return (
      <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return currentUser ? <MainApp /> : <AuthScreens />;
}

export default function App() {
  return (
    <AuthProvider>
      <ReviewsProvider>
        <Root />
      </ReviewsProvider>
    </AuthProvider>
  );
}