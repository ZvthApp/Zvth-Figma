import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS, FONT_SIZES } from '../constants';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface LoginScreenOTPProps {
  onLogin: () => void;
}

export const LoginScreenOTP: React.FC<LoginScreenOTPProps> = ({ onLogin }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');

  const handleSendOTP = () => {
    if (phoneNumber.length === 10) {
      setStep('otp');
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      onLogin();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>Z</Text>
            </View>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Enter your details to continue</Text>
          </View>

          {step === 'phone' ? (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Phone Number</Text>
              <View style={styles.phoneInputRow}>
                <View style={styles.countryCode}>
                  <Text style={styles.countryCodeText}>+91</Text>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="Enter phone number"
                  keyboardType="phone-pad"
                  maxLength={10}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  placeholderTextColor={COLORS.gray[400]}
                />
              </View>
              <TouchableOpacity
                style={[styles.button, phoneNumber.length !== 10 && styles.buttonDisabled]}
                onPress={handleSendOTP}
                disabled={phoneNumber.length !== 10}
              >
                <LinearGradient
                  colors={[COLORS.electricCoral, COLORS.neonOrange]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradient}
                >
                  <Text style={styles.buttonText}>Send OTP</Text>
                  <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Enter 6-digit OTP</Text>
              <TextInput
                style={styles.otpInput}
                placeholder="0 0 0 0 0 0"
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                onChangeText={setOtp}
                placeholderTextColor={COLORS.gray[400]}
              />
              <TouchableOpacity
                style={[styles.button, otp.length !== 6 && styles.buttonDisabled]}
                onPress={handleVerifyOTP}
                disabled={otp.length !== 6}
              >
                <LinearGradient
                  colors={[COLORS.electricCoral, COLORS.neonOrange]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradient}
                >
                  <Text style={styles.buttonText}>Verify & Login</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity style={styles.resendContainer} onPress={() => setStep('phone')}>
                <Text style={styles.resendText}>Didn't receive code? </Text>
                <Text style={styles.resendBold}>Change Number</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: COLORS.electricCoral,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  title: {
    fontSize: 28,
    fontFamily: FONTS.poppins.bold,
    color: COLORS.gray[900],
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray[500],
    fontFamily: FONTS.inter.regular,
  },
  inputContainer: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontFamily: FONTS.inter.medium,
    color: COLORS.gray[700],
    marginBottom: 8,
  },
  phoneInputRow: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  countryCode: {
    paddingHorizontal: 16,
    height: 56,
    backgroundColor: COLORS.gray[50],
    borderRadius: 12,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray[200],
    marginRight: 12,
  },
  countryCodeText: {
    fontSize: 16,
    fontFamily: FONTS.inter.semiBold,
    color: COLORS.gray[900],
  },
  input: {
    flex: 1,
    height: 56,
    backgroundColor: COLORS.gray[50],
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: FONTS.inter.semiBold,
    color: COLORS.gray[900],
    borderWidth: 1,
    borderColor: COLORS.gray[200],
  },
  otpInput: {
    width: '100%',
    height: 64,
    backgroundColor: COLORS.gray[50],
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 24,
    letterSpacing: 8,
    fontFamily: FONTS.inter.bold,
    color: COLORS.gray[900],
    borderWidth: 1,
    borderColor: COLORS.gray[200],
    marginBottom: 24,
  },
  button: {
    height: 56,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: COLORS.electricCoral,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  gradient: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontFamily: FONTS.poppins.semiBold,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  resendText: {
    color: COLORS.gray[500],
    fontSize: 14,
  },
  resendBold: {
    color: COLORS.electricCoral,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
