import { useEffect, useState } from 'react';
import RNBootSplash from 'react-native-bootsplash';
import SplashScreen from './src/screens/Splash/SplashScreen';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

function App() {

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    RNBootSplash.hide({ fade: true });
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);

  }, []);
  return (
    isLoading
      ? <SplashScreen />: <NavigationContainer><AppNavigator /></NavigationContainer>
   );
}

export default App;