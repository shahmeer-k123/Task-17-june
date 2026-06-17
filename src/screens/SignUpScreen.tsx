import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { styles, colors } from '../constants/styles';

interface SignUpScreenProps {
  onNavigate: (screen: 'SignUp' | 'Login') => void;
}

export default function SignUpScreen({ onNavigate }: SignUpScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  // Validation functions
  const validateName = (value: string): boolean => {
    return /^[a-zA-Z\s]*$/.test(value) && value.length > 0;
  };

  const validateEmail = (value: string): boolean => {
    return value.includes('@') && value.includes('.');
  };

  const validatePassword = (value: string): boolean => {
    return value.length >= 10;
  };

  const validateConfirmPassword = (value: string): boolean => {
    return value === password && value.length > 0;
  };

  // Check if all fields are valid
  const isFormValid = (): boolean => {
    return (
      validateName(name) &&
      validateEmail(email) &&
      validatePassword(password) &&
      validateConfirmPassword(confirmPassword)
    );
  };

  const handleSubmit = () => {
    let newErrors: typeof errors = {};

    if (!validateName(name)) {
      newErrors.name = 'Name must contain only alphabets';
    }
    if (!validateEmail(email)) {
      newErrors.email = 'Email must include @ and .';
    }
    if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 10 characters';
    }
    if (!validateConfirmPassword(confirmPassword)) {
      newErrors.confirmPassword = 'Passwords must match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // All validations passed
    Alert.alert('Registration Successful', 'Your account has been created!', [
      {
        text: 'OK',
        onPress: () => {
          onNavigate('Login');
        },
      },
    ]);
  };

  const handleNameChange = (value: string) => {
    setName(value);
    setErrors({ ...errors, name: undefined });
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setErrors({ ...errors, email: undefined });
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setErrors({ ...errors, password: undefined });
  };

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value);
    setErrors({ ...errors, confirmPassword: undefined });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Create Account</Text>

          {/* Name Input */}
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor={colors.darkGrey}
            value={name}
            onChangeText={handleNameChange}
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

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
            placeholder="Password (min 10 characters)"
            placeholderTextColor={colors.darkGrey}
            value={password}
            onChangeText={handlePasswordChange}
            secureTextEntry
          />
          {errors.password && (
            <Text style={styles.errorText}>{errors.password}</Text>
          )}

          {/* Confirm Password Input */}
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor={colors.darkGrey}
            value={confirmPassword}
            onChangeText={handleConfirmPasswordChange}
            secureTextEntry
          />
          {errors.confirmPassword && (
            <Text style={styles.errorText}>{errors.confirmPassword}</Text>
          )}

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              styles.button,
              !isFormValid() && styles.buttonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={!isFormValid()}
          >
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Login Link */}
          <View style={styles.loginLink}>
            <Text style={styles.loginLinkText}>
              Already have an account?{' '}
              <Text
                style={styles.loginLinkButton}
                onPress={() => onNavigate('Login')}
              >
                Login
              </Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
