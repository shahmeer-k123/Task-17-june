import React, { useState } from 'react';
import { SafeAreaView } from 'react-native';
import SignUpScreen from './src/screens/SignUpScreen';
import LoginScreen from './src/screens/LoginScreen';
import { styles } from './src/constants/styles';

type Screen = 'SignUp' | 'Login';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('SignUp');

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  return (
    <SafeAreaView style={styles.container}>
      {currentScreen === 'SignUp' ? (
        <SignUpScreen onNavigate={navigateTo} />
      ) : (
        <LoginScreen onNavigate={navigateTo} />
      )}
    </SafeAreaView>
  );
}

