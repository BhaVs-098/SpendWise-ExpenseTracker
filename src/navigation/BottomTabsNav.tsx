import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/dashboard/DashBoardScreen';
import ExpensesScreen from '../screens/Expenses/ExpensesScreen';
import AddExpenseScreen from '../screens/AddExpense/AddExpenseScreen';
import ReportsScreen from '../screens/Reports/ReportsScreen';
import SettingsScreen from '../screens/Settings/SettingsScreen';
import { COLORS } from '../theme';

const Tab = createBottomTabNavigator();

const BottomTabs = ({
  setIsLoggedIn,
}: any) => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#111827',
          borderTopWidth: 0,
          height: 82,
          position: 'absolute',
          elevation: 0,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text
              style={{
                fontSize: 24,
                opacity: focused ? 1 : 0.5,
              }}
            >
              🏠
            </Text>
          ),
        }}
      />
      <Tab.Screen
        name="Expenses"
        component={ExpensesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text
              style={{
                fontSize: 24,
                opacity: focused ? 1 : 0.5,
              }}
            >
              💳
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Add"
        component={AddExpenseScreen}
        options={{
          tabBarButton: props => (
            <TouchableOpacity
              onPress={props.onPress}
              style={{
                top: -22,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                  backgroundColor: COLORS.primaryGradientStart,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderWidth: 6,
                  borderColor: '#03121A',
                }}
              >
                <Text
                  style={{
                    fontSize: 34,
                    color: '#03121A',
                    fontWeight: '700',
                  }}
                >
                  +
                </Text>
              </View>
            </TouchableOpacity>
          ),
        }}
      />

      <Tab.Screen
        name="Reports"
        component={ReportsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text
              style={{
                fontSize: 24,
                opacity: focused ? 1 : 0.5,
              }}
            >
              📊
            </Text>
          ),
        }}
      />

      <Tab.Screen name="Settings">
        {props => <SettingsScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default BottomTabs;
