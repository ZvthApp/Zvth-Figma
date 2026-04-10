import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS } from '../constants';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AppLogo } from '../components/AppLogo';

interface OnboardingRoleProps {
  onComplete: () => void;
}

export const OnboardingRole: React.FC<OnboardingRoleProps> = ({ onComplete }) => {
  const [role, setRole] = useState<'creator' | 'viewer' | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <AppLogo size={60} showText={false} />
        <Text style={styles.title}>Choose your role</Text>
        <Text style={styles.subtitle}>You can change this anytime in settings</Text>

        <View style={styles.rolesRow}>
          <TouchableOpacity 
            style={[styles.roleCard, role === 'creator' && styles.roleCardSelected]}
            onPress={() => setRole('creator')}
          >
            <View style={[styles.iconBox, role === 'creator' && styles.iconBoxSelected]}>
              <Ionicons name="sparkles" size={32} color={role === 'creator' ? COLORS.white : COLORS.electricCoral} />
            </View>
            <Text style={styles.roleTitle}>Creator</Text>
            <Text style={styles.roleDescription}>Share your talent and grow your vibe</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.roleCard, role === 'viewer' && styles.roleCardSelected]}
            onPress={() => setRole('viewer')}
          >
            <View style={[styles.iconBox, role === 'viewer' && styles.iconBoxSelected]}>
              <Ionicons name="eye" size={32} color={role === 'viewer' ? COLORS.white : COLORS.skyBlue} />
            </View>
            <Text style={styles.roleTitle}>Viewer</Text>
            <Text style={styles.roleDescription}>Explore and support amazing talents</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, !role && styles.buttonDisabled]}
          disabled={!role}
          onPress={onComplete}
        >
          <LinearGradient
            colors={[COLORS.electricCoral, COLORS.neonOrange]}
            style={styles.gradient}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontFamily: FONTS.poppins.bold,
    color: COLORS.gray[900],
    marginBottom: 8,
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray[500],
    fontFamily: FONTS.inter.regular,
    marginBottom: 60,
    textAlign: 'center',
  },
  rolesRow: {
    flexDirection: 'row',
    gap: 16,
  },
  roleCard: {
    flex: 1,
    backgroundColor: COLORS.gray[50],
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  roleCardSelected: {
    borderColor: COLORS.electricCoral,
    backgroundColor: COLORS.white,
    shadowColor: COLORS.electricCoral,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  iconBoxSelected: {
    backgroundColor: COLORS.electricCoral,
  },
  roleTitle: {
    fontSize: 18,
    fontFamily: FONTS.poppins.bold,
    color: COLORS.gray[900],
    marginBottom: 8,
  },
  roleDescription: {
    fontSize: 12,
    color: COLORS.gray[500],
    textAlign: 'center',
    lineHeight: 18,
  },
  footer: {
    padding: 24,
  },
  button: {
    height: 56,
    borderRadius: 16,
    overflow: 'hidden',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontFamily: FONTS.poppins.semiBold,
  },
});
