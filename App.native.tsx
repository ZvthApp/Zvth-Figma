import React, { useState, useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SplashScreen } from './src/screens/SplashScreen';
import { LoginScreenOTP } from './src/screens/LoginScreenOTP';
import { OnboardingInterests } from './src/screens/OnboardingInterests';
import { OnboardingRole } from './src/screens/OnboardingRole';
import { HomeFeed } from './src/screens/HomeFeed';
import { ShortFilms } from './src/screens/ShortFilms';
import { MusicPlayer } from './src/screens/MusicPlayer';
import { ProfileScreen } from './src/screens/ProfileScreen';
import BottomNavigation from './src/components/BottomNavigation';
import { useFonts } from 'expo-font';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<'interests' | 'role' | 'complete'>('interests');
  const [activeTab, setActiveTab] = useState('home');

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'),
    'Poppins-SemiBold': require('./assets/fonts/Poppins-SemiBold.ttf'),
    'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
    'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
    'Inter-Medium': require('./assets/fonts/Inter-Medium.ttf'),
    'Inter-SemiBold': require('./assets/fonts/Inter-SemiBold.ttf'),
    'Inter-Bold': require('./assets/fonts/Inter-Bold.ttf'),
  });

  useEffect(() => {
    if (fontError) {
      console.error('Error loading fonts:', fontError);
    }
  }, [fontError]);

  const handleSplashComplete = () => setShowSplash(false);
  const handleLogin = () => setIsLoggedIn(true);
  
  const handleInterestsComplete = () => setOnboardingStep('role');
  const handleRoleComplete = () => setOnboardingStep('complete');

  const renderContent = () => {
    if (showSplash) {
      return <SplashScreen onComplete={handleSplashComplete} />;
    }

    if (!isLoggedIn) {
      return <LoginScreenOTP onLogin={handleLogin} />;
    }

    if (onboardingStep === 'interests') {
      return <OnboardingInterests onComplete={handleInterestsComplete} />;
    }

    if (onboardingStep === 'role') {
      return <OnboardingRole onComplete={handleRoleComplete} />;
    }

    return (
      <View style={styles.mainWrapper}>
        <View style={styles.content}>
          {(() => {
            switch (activeTab) {
              case 'home': return <HomeFeed />;
              case 'films': return <ShortFilms />;
              case 'music': return <MusicPlayer />;
              case 'profile': return <ProfileScreen />;
              default: return <HomeFeed />;
            }
          })()}
        </View>
        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </View>
    );
  };

  if (!fontsLoaded && !fontError) {
    return (
      <View style={[styles.container, { backgroundColor: '#fff' }]}>
        <StatusBar barStyle="dark-content" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        {renderContent()}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mainWrapper: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

