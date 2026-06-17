import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { styles, colors } from '../constants/styles';

interface LoginScreenProps {
  onNavigate: (screen: 'SignUp' | 'Login') => void;
}

export default function LoginScreen({ onNavigate }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  // Validation - check if fields are not empty
  const isFormValid = (): boolean => {
    return email.length > 0 && password.length > 0;
  };

  const handleSubmit = () => {
    let newErrors: typeof errors = {};

    if (email.length === 0) {
      newErrors.email = 'Email is required';
    }
    if (password.length === 0) {
      newErrors.password = 'Password is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Login successful
    Alert.alert('Welcome', `Welcome back, ${email}!`, [
      {
        text: 'OK',
        onPress: () => {
          // You can add navigation to home screen here if needed
        },
      },
    ]);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setErrors({ ...errors, email: undefined });
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setErrors({ ...errors, password: undefined });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Welcome Back</Text>

          {/* Email Input */}
          <TextInput
            style={styles.input}
            placeholder="Email Address"
            placeholderTextColor={colors.darkGrey}
            value={email}
            onChangeText={handleEmailChange}
            keyboardType="email-address"
          />
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

          {/* Password Input */}
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={colors.darkGrey}
            value={password}
            onChangeText={handlePasswordChange}
            secureTextEntry
          />
          {errors.password && (
            <Text style={styles.errorText}>{errors.password}</Text>
          )}

          {/* Login Button */}
          <TouchableOpacity
            style={[
              styles.button,
              !isFormValid() && styles.buttonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={!isFormValid()}
          >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View style={styles.loginLink}>
            <Text style={styles.loginLinkText}>
              Don't have an account?{' '}
              <Text
                style={styles.loginLinkButton}
                 onPress={() => onNavigate('SignUp')}
              >
                Sign Up
              </Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
