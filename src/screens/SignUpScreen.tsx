import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';

function SignupScreen({navigation}:any) {
    const [fullName, setFullName] = useState('');
    const [fullNameError, setFullNameError] = useState('');
    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [income, setIncome] = useState('');
    const validateForm = () => {
  let valid = true;
  setFullNameError('');
  setEmailError('');
  setPasswordError('');
  if (!fullName.trim()) {
    setFullNameError('Full name is required');
    valid = false;
  }
  if (!email.trim()) {
    setEmailError('Email is required');
    valid = false;
  }
  if (!password.trim()) {
    setPasswordError('Password is required');

    valid = false;

  } else if (password.length < 8) {
    setPasswordError(
      'Password must be at least 8 characters'
    );
    valid = false;
  }
  return valid;
};


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="padding">
      <TouchableWithoutFeedback
        onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <View style={styles.topSection}>
              <Text style={styles.title}>
                Create Account
              </Text>
              <Text style={styles.subtitle}>
                Start tracking your expenses
              </Text>
            </View>

            <View style={styles.formSection}>
                <Text style={styles.label}>
                 FULL NAME
                </Text>
                <TextInput
                    placeholder="John Doe"
                    placeholderTextColor="#7A7A7A"
                    style={styles.input}
                    value={fullName}
                    onChangeText={(text) => {
                        setFullName(text);
                        if (fullNameError) {
                        setFullNameError('');
                        }
                    }}
                />
                {fullNameError ? (
                    <Text style={styles.errorText}>
                    {fullNameError}
                    </Text>
                ) : null}

                <Text style={styles.label}>
                    EMAIL
                </Text>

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

                    onChangeText={(text) => {

                        setEmail(text);

                        if (emailError) {
                        setEmailError('');
                        }

                    }}
                />
                {emailError ? (
                <Text style={styles.errorText}>
                    {emailError}
                </Text>
                ) : null}
                <Text style={styles.label}>
                    PASSWORD
                </Text>

                <View style={styles.passwordContainer}>

                    <TextInput
                        placeholder="Min 8 characters"
                        placeholderTextColor="#7A7A7A"

                        style={styles.passwordInput}

                        secureTextEntry={!passwordVisible}

                        value={password}

                        onChangeText={(text) => {

                        setPassword(text);
                        if (passwordError) {
                            setPasswordError('');
                        }

                        }}
                    />
                    <TouchableOpacity
                        style={styles.eyeButton}
                        onPress={() =>
                        setPasswordVisible(!passwordVisible)
                        }>

                        <Text style={styles.eyeText}>
                        {passwordVisible ? 'Hide' : 'Show'}
                        </Text>

                    </TouchableOpacity>
                </View>
                {passwordError ? (
                <Text style={styles.errorText}>
                    {passwordError}
                </Text>
                ) : null}

            
                <Text style={styles.label}>
                MONTHLY INCOME (OPTIONAL)
                </Text>
                <TextInput
                placeholder="₹ 0.00"
                placeholderTextColor="#7A7A7A"
                style={styles.input}
                keyboardType="numeric"
                value={income}
                onChangeText={setIncome}
                />
                <TouchableOpacity
                    style={styles.createButton}
                    activeOpacity={0.85}
                    onPress={() => {
                        if (validateForm()) {
                        console.log('Account created');
                        }
                    }}
                >
                <Text style={styles.createButtonText}>
                    Create Account
                </Text>

                </TouchableOpacity>
            </View>

            <View style={styles.bottomSection}>

                <Text style={styles.bottomText}>
                    Already have an account?
                </Text>

                <Text style={styles.signInText} onPress={() => navigation.navigate('Login')}>
                    {' '}Sign In
                </Text>

            </View>
        </View>
        
        </ScrollView>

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
eyeButton: {
  paddingLeft: 14,
},
eyeText: {
  color: '#00FF99',
  fontWeight: '600',
  fontSize: 14,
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
});