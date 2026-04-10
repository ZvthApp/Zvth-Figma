import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS } from '../constants';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AppLogo } from '../components/AppLogo';

interface LoginScreenOTPProps {
  onLogin: (isNewUser: boolean) => void;
}

export const LoginScreenOTP: React.FC<LoginScreenOTPProps> = ({ onLogin }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  
  // State for UX and errors
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Validate Indian Phone Number: Starts with 6-9, exactly 10 digits
  const isValidPhone = (number: string) => /^[6-9]\d{9}$/.test(number);

  // Mock API: Send OTP
  const mockSendOTP = async (number: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock failure if ends in 5
        if (number.endsWith('5')) {
          reject(new Error('Network error. Failed to send OTP.'));
        } else {
          resolve();
        }
      }, 1500);
    });
  };

  // Mock API: Verify OTP & check user
  const mockVerifyOTP = async (number: string, code: string): Promise<{ isNewUser: boolean }> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (code !== '123456') { // Let's make 123456 the universal valid OTP for testing
          reject(new Error('Invalid OTP code entered.'));
        } else {
          // If phone ends with 0 or 1, mock as existing user. Otherwise mock new user.
          const isNewUser = !['0', '1'].includes(number.slice(-1));
          resolve({ isNewUser });
        }
      }, 1500);
    });
  };

  const handleSendOTP = async () => {
    if (!isValidPhone(phoneNumber)) {
      setErrorMessage('Please enter a valid Indian number starting with 6-9');
      return;
    }
    setErrorMessage('');
    setIsLoading(true);
    try {
      await mockSendOTP(phoneNumber);
      setStep('otp');
    } catch (e: any) {
      setErrorMessage(e.message || 'Failed to send OTP. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) return;
    setErrorMessage('');
    setIsLoading(true);
    try {
      const response = await mockVerifyOTP(phoneNumber, otp);
      onLogin(response.isNewUser);
    } catch (e: any) {
      setErrorMessage(e.message || 'Verification failed. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <AppLogo size={90} showText={false} />
            <Text style={styles.title}>Welcome to Zvth</Text>
            <Text style={styles.subtitle}>Enter your details to continue</Text>
          </View>

          {errorMessage !== '' && (
            <View style={styles.errorContainer}>
              <Ionicons name="warning" size={16} color={COLORS.neonOrange} />
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          )}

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
                  onChangeText={(text) => {
                    setPhoneNumber(text.replace(/[^0-9]/g, ''));
                    setErrorMessage('');
                  }}
                  placeholderTextColor={COLORS.gray[400]}
                />
              </View>
              <TouchableOpacity
                style={[styles.button, (!isValidPhone(phoneNumber) || isLoading) && styles.buttonDisabled]}
                onPress={handleSendOTP}
                disabled={!isValidPhone(phoneNumber) || isLoading}
              >
                <LinearGradient
                  colors={[COLORS.electricCoral, COLORS.neonOrange]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradient}
                >
                  {isLoading ? (
                    <ActivityIndicator color={COLORS.white} />
                  ) : (
                    <>
                      <Text style={styles.buttonText}>Send OTP</Text>
                      <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Enter 6-digit OTP (use 123456)</Text>
              <TextInput
                style={styles.otpInput}
                placeholder="0 0 0 0 0 0"
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                onChangeText={(text) => {
                  setOtp(text.replace(/[^0-9]/g, ''));
                  setErrorMessage('');
                }}
                placeholderTextColor={COLORS.gray[400]}
              />
              <TouchableOpacity
                style={[styles.button, (otp.length !== 6 || isLoading) && styles.buttonDisabled]}
                onPress={handleVerifyOTP}
                disabled={otp.length !== 6 || isLoading}
              >
                <LinearGradient
                  colors={[COLORS.electricCoral, COLORS.neonOrange]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradient}
                >
                  {isLoading ? (
                    <ActivityIndicator color={COLORS.white} />
                  ) : (
                    <Text style={styles.buttonText}>Verify & Login</Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity style={styles.resendContainer} onPress={() => setStep('phone')} disabled={isLoading}>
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
    marginBottom: 40,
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
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 24,
    gap: 8,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.neonOrange,
  },
  errorText: {
    color: COLORS.neonOrange,
    fontSize: 14,
    fontFamily: FONTS.inter.medium,
    flex: 1,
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
