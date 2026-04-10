import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS } from '../constants';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AppLogo } from '../components/AppLogo';

const { width } = Dimensions.get('window');

const interests = [
  'Music', 'Dance', 'Art', 'Acting', 'Photography', 'Comedy', 
  'Cooking', 'Wellness', 'Sports', 'Gaming', 'Technology', 'Beauty'
];

interface OnboardingInterestsProps {
  onComplete: () => void;
}

export const OnboardingInterests: React.FC<OnboardingInterestsProps> = ({ onComplete }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    if (selected.includes(interest)) {
      setSelected(selected.filter(i => i !== interest));
    } else {
      setSelected([...selected, interest]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <AppLogo size={60} showText={false} />
        <Text style={styles.title}>What are you interested in?</Text>
        <Text style={styles.subtitle}>Choose 3 or more to personalize your feed</Text>

        <View style={styles.grid}>
          {interests.map((interest) => {
            const isSelected = selected.includes(interest);
            return (
              <TouchableOpacity
                key={interest}
                onPress={() => toggleInterest(interest)}
                style={[styles.chip, isSelected && styles.chipSelected]}
              >
                <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                  {interest}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, selected.length < 3 && styles.buttonDisabled]}
          disabled={selected.length < 3}
          onPress={onComplete}
        >
          <LinearGradient
            colors={[COLORS.electricCoral, COLORS.neonOrange]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradient}
          >
            <Text style={styles.buttonText}>Continue</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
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
  },
  title: {
    fontSize: 28,
    fontFamily: FONTS.poppins.bold,
    color: COLORS.gray[900],
    marginBottom: 8,
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray[500],
    fontFamily: FONTS.inter.regular,
    marginBottom: 40,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: COLORS.gray[50],
    borderWidth: 1,
    borderColor: COLORS.gray[200],
  },
  chipSelected: {
    backgroundColor: COLORS.electricCoral,
    borderColor: COLORS.electricCoral,
  },
  chipText: {
    fontSize: 14,
    fontFamily: FONTS.inter.medium,
    color: COLORS.gray[700],
  },
  chipTextSelected: {
    color: COLORS.white,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[100],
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
});
