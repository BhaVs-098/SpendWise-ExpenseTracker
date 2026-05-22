import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import LogInScreen from '../screens/LogInScreen';
import SignupScreen from '../screens/SignUpScreen';

const Stack = createNativeStackNavigator();
function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{
    headerShown: false,
  }}>
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
      />

      <Stack.Screen
        name="Login"
        component={LogInScreen}
      />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

export default AppNavigator;
