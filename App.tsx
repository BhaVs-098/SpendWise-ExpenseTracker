// import { useEffect, useState } from 'react';
// import RNBootSplash from 'react-native-bootsplash';
// import SplashScreen from './src/screens/Splash/SplashScreen';
// import { NavigationContainer } from '@react-navigation/native';
// import AppNavigator from './src/navigation/AppNavigator';
// import { getLoginState } from './src/storage/authStorage';

// function App() {
//   const [isLoading, setIsLoading] = useState(true);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   useEffect(() => {
//     RNBootSplash.hide({ fade: true });
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 2000);

//     return () => clearTimeout(timer);
//   }, []);
//   return (

//   isLoading

//     ? <SplashScreen />

//     : (

//       <AppNavigator
//         isLoggedIn={isLoggedIn}
//       />
//     )
// );
// }
// export default App;

import { useEffect, useState } from 'react';
import RNBootSplash from 'react-native-bootsplash';
import SplashScreen from './src/screens/Splash/SplashScreen';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { getLoginState } from './src/storage/authStorage';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedIn = getLoginState();

    setIsLoggedIn(loggedIn ?? false);

    RNBootSplash.hide({
      fade: true,
    });

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return isLoading ? (
    <SplashScreen />
  ) : (
    <NavigationContainer>
      <AppNavigator isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
    </NavigationContainer>
  );
}

export default App;
