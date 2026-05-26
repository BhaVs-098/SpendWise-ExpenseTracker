import React from 'react';
import {
  View,
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';
import {
  clearLoginState,
} from '../../storage/authStorage';

const SettingsScreen = ({
  setIsLoggedIn,
}: any) => {

  const handleLogout = () => {

    clearLoginState();

    setIsLoggedIn(false);
  };

  return (

    <View style={styles.container}>

      <Pressable
        style={styles.logoutButton}
        onPress={handleLogout}
      >

        <Text style={styles.logoutText}>
          Logout
        </Text>

      </Pressable>

    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({

  container: {

    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',
  },

  logoutButton: {

    backgroundColor: '#EF4444',

    paddingVertical: 14,

    paddingHorizontal: 30,

    borderRadius: 14,
  },

  logoutText: {

    color: 'white',

    fontSize: 18,

    fontWeight: '700',
  },
});