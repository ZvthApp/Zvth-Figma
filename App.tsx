import React, { useState, useEffect } from 'react';
import { View, StyleSheet, StatusBar, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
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
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<'interests' | 'role' | 'complete'>('interests');
  const [activeTab, setActiveTab] = useState('home');

  const [fontsLoaded] = useFonts({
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
    const checkSession = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const onboardStatus = await AsyncStorage.getItem('onboardingComplete');
        
        if (token) {
          setIsLoggedIn(true);
          if (onboardStatus === 'true') {
            setOnboardingStep('complete');
          }
        }
      } catch (error) {
        console.error('Error checking session:', error);
      } finally {
        setIsLoading(false);
      }
    };
    checkSession();
  }, []);

  const handleLogin = async (isNewUser: boolean) => {
    try {
      await AsyncStorage.setItem('userToken', 'dummy_token_123');
      setIsLoggedIn(true);
      if (!isNewUser) {
        await AsyncStorage.setItem('onboardingComplete', 'true');
        setOnboardingStep('complete');
      } else {
        setOnboardingStep('interests');
      }
    } catch (e) {
      console.error('Failed to save login data');
    }
  };
  
  const handleInterestsComplete = () => setOnboardingStep('role');
  const handleRoleComplete = async () => {
    try {
      await AsyncStorage.setItem('onboardingComplete', 'true');
    } catch (e) {
      console.error('Failed to save onboarding data');
    }
    setOnboardingStep('complete');
  };

  const renderContent = () => {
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

  // We only block on loading the session, not the fonts (fonts will pop in when ready)
  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <StatusBar barStyle="dark-content" />
        <Text>Loading Zvth...</Text>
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
