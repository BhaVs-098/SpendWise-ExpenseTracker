import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Keyboard,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

function LoginScreen({navigation}:any) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const validateForm = () => {
    let valid = true;
    setEmailError('');
    setPasswordError('');
    if (!email.trim()) {
      setEmailError('Email is required');
      valid = false;
    }
    if (!password.trim()) {
      setPasswordError('Password is required');
      valid = false;
    }

    return valid;
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior='padding'>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >

            <View style={styles.container}>
            <View style={styles.topSection}>
                <Text style={styles.welcomeText}>WELCOME BACK</Text>

                <Text style={styles.subText}>
                Sign in to continue
                </Text>
            </View>

            <View style={styles.formSection}>
                <Text style={styles.label}>EMAIL</Text>
                <TextInput
                    placeholder="you@email.com"
                    placeholderTextColor="#7A7A7A"
                    style={styles.input}
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    autoCorrect={false}
                />
                {emailError ? (
              <Text style={styles.errorText}>
                {emailError}
              </Text>
            ) : null}
                <Text style={styles.label}>PASSWORD</Text>
                <View style={styles.passwordContainer}>
                    
                <TextInput
                    placeholder="••••••••"
                    placeholderTextColor="#7A7A7A"
                    secureTextEntry={!passwordVisible}
                    style={styles.passwordInput}
                    value={password}
                    onChangeText={setPassword}
                    returnKeyType="done"
                    
                />

                <TouchableOpacity
                        style={styles.eyeButton}
                        onPress={() =>
                        setPasswordVisible(!passwordVisible)
                        }
                >       
                    <Ionicons
                    name={passwordVisible
                            ? 'eye-off-outline'
                            : 'eye-outline'
                    }
                    size={24}
                    color="#B8B8B8"
                    />

                </TouchableOpacity>
                </View>
                {passwordError ? (
                    <Text style={styles.errorText}>{passwordError}</Text>
                ) : null}

                <TouchableOpacity style={styles.forgotContainer}>
                <Text style={styles.forgotText}>Forgot password?</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.signInButton}
                    onPress={() => {
                        if (validateForm()) {
                        console.log('Login success');
                        }
                    }}>
                    <Text style={styles.signInText}>Sign In</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomContainer}>
                <Text style={styles.bottomText}>
                Don't have an account?
                </Text>

                <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                <Text style={styles.signupText}> Sign up</Text>
                </TouchableOpacity>
            </View>
            </View>
            </ScrollView>
        </TouchableWithoutFeedback>
    </KeyboardAvoidingView>        
  );
}

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    minHeight: '100%',
    backgroundColor: '#0B0B0B',
    paddingHorizontal: 24,
    paddingVertical: 60,
    paddingTop: 60,
    paddingBottom: 30,
  },

  topSection: {
    marginTop: 40,
  },

  welcomeText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 1,
  },

  subText: {
    color: '#7A7A7A',
    fontSize: 16,
    marginTop: 8,
  },

  formSection: {
  marginTop: 60,
},
  label: {
  color: '#7A7A7A',
  fontSize: 13,
  marginBottom: 10,
  marginTop: 10,
  letterSpacing: 1,
},

errorText: {
  color: '#FF5A5F',
  marginTop: 6,
  marginLeft: 4,
  fontSize: 13,
},
  input: {
    backgroundColor: '#151515',
    borderRadius: 14,
    paddingHorizontal: 18,
    height: 58,
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#1F1F1F',
  },

  passwordContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  backgroundColor: '#151515',
  borderRadius: 14,
  paddingHorizontal: 18,
  borderWidth: 1,
  borderColor: '#1F1F1F',
  height: 58,
},

passwordInput: {
  flex: 1,
  color: '#FFFFFF',
  fontSize: 16,
},

eyeButton: {
  paddingLeft: 12,
  justifyContent: 'center',
  alignItems: 'center',
},
  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: 10,
  },

  forgotText: {
    color: '#00FF99',
    fontSize: 14,
    fontWeight: '600',
  },

  signInButton: {
    backgroundColor: '#00FF99',
    height: 58,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },

  signInText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '700',
  },

  bottomContainer: {
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 'auto',
  paddingBottom: 20,
},

  bottomText: {
    color: '#7A7A7A',
    fontSize: 15,
  },
  signupText: {
    color: '#00FF99',
    fontSize: 15,
    fontWeight: '700',
  },
});