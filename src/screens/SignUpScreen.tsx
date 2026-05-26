import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { validateEmail, validatePassword } from '../utils/validator';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { saveLoginState, saveUser } from '../storage/authStorage';

function SignupScreen({ navigation, setIsLoggedIn }: any) {
  const [fullName, setFullName] = useState('');
  const [fullNameError, setFullNameError] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [income, setIncome] = useState('');
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const validateForm = () => {
    let isValid = true;

    setFullNameError('');
    setEmailError('');
    setPasswordError('');

    if (!fullName.trim()) {
      setFullNameError('Full name is required');
      isValid = false;
    }

    if (!email.trim()) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Enter a valid email');
      isValid = false;
    }

    if (!password.trim()) {
      setPasswordError('Password is required');
      isValid = false;
    } else if (!validatePassword(password)) {
      setPasswordError(
        'Password must contain:\n• 8 characters\n• one uppercase letter\n• one number\n• one special character',
      );

      isValid = false;
    }
    return isValid;
  };
  const handleSignup = async () => {
    if (!validateForm()) {
      return;
    }
    try {
      const existingUserResponse = await fetch(
        `http://10.0.2.2:3001/users?email=${email}`,
      );
      const existingUsers = await existingUserResponse.json();
      if (existingUsers.length > 0) {
        setEmailError('Email already exists');
        return;
      }
      const newUser = {
        fullName,
        email,
        password,
        income: Number(income) || 0,
      };
      const response = await fetch('http://10.0.2.2:3001/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newUser),
      });
      console.log(response.status);
      const data = await response.json();

      console.log(data);
      if (response.ok) {
        console.log('Signup success');

        saveLoginState(true);
        setIsLoggedIn(true);
        saveUser(data);
      } else {
        console.log('Signup failed');
      }
    } catch (error) {
      console.log('Signup error:', error);
    }
  };
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAwareScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          enableOnAndroid={true}
          extraScrollHeight={30}
        >
          <View style={styles.container}>
            <View style={styles.topSection}>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>Start tracking your expenses</Text>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.label}>FULL NAME</Text>
              <TextInput
                placeholder="John Doe"
                placeholderTextColor="#7A7A7A"
                style={styles.input}
                value={fullName}
                onChangeText={text => {
                  setFullName(text);
                  if (fullNameError) {
                    setFullNameError('');
                  }
                }}
              />
              {fullNameError ? (
                <Text style={styles.errorText}>{fullNameError}</Text>
              ) : null}
              <Text style={styles.label}>EMAIL</Text>
              <TextInput
                placeholder="you@email.com"
                placeholderTextColor="#7A7A7A"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                value={email}
                onChangeText={text => {
                  setEmail(text);
                  if (emailError) {
                    setEmailError('');
                  }
                }}
              />
              {emailError ? (
                <Text style={styles.errorText}>{emailError}</Text>
              ) : null}
              <Text style={styles.label}>PASSWORD</Text>

              <View style={styles.passwordContainer}>
                <TextInput
                  placeholder="Min 8 characters"
                  placeholderTextColor="#7A7A7A"
                  style={styles.passwordInput}
                  secureTextEntry={!passwordVisible}
                  value={password}
                  onChangeText={text => {
                    setPassword(text);
                    if (passwordError) {
                      setPasswordError('');
                    }
                  }}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                />
                <TouchableOpacity
                  onPress={() => setPasswordVisible(!passwordVisible)}
                >
                  <Text style={styles.eyeIcon}>
                    {passwordVisible ? '👁️' : '🙈'}
                  </Text>
                </TouchableOpacity>
              </View>
              {passwordError ? (
                <Text style={styles.errorText}>{passwordError}</Text>
              ) : null}
              {isPasswordFocused && !validatePassword(password) && (
                <Text style={styles.passwordRules}>
                  Password must contain:
                  {'\n'}• 8 characters
                  {'\n'}• one uppercase letter
                  {'\n'}• one number
                  {'\n'}• one special character
                </Text>
              )}

              <Text style={styles.label}>MONTHLY INCOME (OPTIONAL)</Text>
              <View style={styles.incomeContainer}>
                {income.length > 0 && <Text style={styles.rupeeSymbol}>₹</Text>}

                <TextInput
                  placeholder="0"
                  placeholderTextColor="#7A7A7A"
                  style={styles.incomeInput}
                  keyboardType="number-pad"
                  value={income}
                  onChangeText={text => {
                    const cleanedText = text.replace(/[^0-9]/g, '');

                    setIncome(cleanedText);
                  }}
                />
              </View>

              <TouchableOpacity
                style={styles.createButton}
                activeOpacity={0.85}
                onPress={handleSignup}
              >
                <Text style={styles.createButtonText}>Create Account</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.bottomSection}>
              <Text style={styles.bottomText}>Already have an account?</Text>

              <Text
                style={styles.signInText}
                onPress={() => navigation.navigate('Login')}
              >
                Sign In
              </Text>
            </View>
          </View>
        </KeyboardAwareScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    minHeight: '100%',
    backgroundColor: '#0B1020',
    paddingHorizontal: 24,
    paddingTop: 70,
    paddingBottom: 30,
  },
  topSection: {
    marginTop: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '700',
  },
  subtitle: {
    color: '#7A7A7A',
    fontSize: 16,
    marginTop: 10,
  },
  formSection: {
    marginTop: 60,
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingBottom: 10,
  },
  bottomText: {
    color: '#7A7A7A',
    fontSize: 15,
  },
  signInText: {
    color: '#00FF99',
    fontSize: 15,
    fontWeight: '700',
  },
  label: {
    color: '#7A7A7A',
    fontSize: 13,
    marginBottom: 10,
    letterSpacing: 1,
  },
  input: {
    backgroundColor: '#1A1F35',
    borderRadius: 14,
    paddingHorizontal: 18,
    height: 58,
    color: '#FFFFFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#2A2F45',
  },
  errorText: {
    color: '#FF5A5F',
    marginTop: 6,
    marginLeft: 4,
    fontSize: 13,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1F35',
    borderRadius: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#2A2F45',
    height: 58,
  },
  passwordInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  eyeIcon: {
    fontSize: 20,
  },
  passwordRules: {
    color: '#94A3B8',
    marginTop: 8,
    fontSize: 13,
    lineHeight: 20,
  },
  createButton: {
    backgroundColor: '#00FF99',
    height: 58,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  createButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '700',
  },
  incomeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1F35',
    borderRadius: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#2A2F45',
    height: 58,
  },
  rupeeSymbol: {
    color: '#FFFFFF',
    fontSize: 18,
    marginRight: 6,
  },
  incomeInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
});
