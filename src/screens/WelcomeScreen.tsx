import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const WelcomeScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.icon}>💰</Text>
          <Text style={styles.title}>Welcome to SpendWise</Text>
          <Text style={styles.tagline}>
            Take control of your finances. Track expenses, set budgets, and save
            smarter.
          </Text>
        </View>
        <View style={styles.bottomContent}>
          <Pressable
            style={({ pressed }) => [
              styles.bottomContent,
              { opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={() => navigation.navigate('Login')}
          >
            <LinearGradient
              colors={['#00C9A7', '#0084FF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>Log In</Text>
            </LinearGradient>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.bottomContent,
              { opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => navigation.navigate('Signup')}
          >
            <View style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Create Account</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#03121A',
  },

  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  centerContent: {
    flex: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 82,
    marginBottom: 28,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  tagline: {
    marginTop: 14,
    fontSize: 16,
    color: '#A0AEC0',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 30,
  },
  bottomContent: {
    flex: 1,
    width: '100%',
  },
  primaryButton: {
    height: 58,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryButtonText: {
    color: '#03121A',
    fontSize: 17,
    fontWeight: 'bold',
  },

  secondaryButton: {
    marginTop: 16,
    height: 58,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#00C9A7',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#03121A',
  },

  secondaryButtonText: {
    color: '#00C9A7',
    fontSize: 17,
    fontWeight: '600',
  },
});
