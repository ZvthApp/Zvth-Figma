import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, FONT_SIZES } from '../constants';
import { BlurView } from 'expo-blur';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface Tab {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
}

const tabs: Tab[] = [
  { id: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
  { id: 'films', label: 'Films', icon: 'film-outline', activeIcon: 'film' },
  { id: 'upload', label: '', icon: 'add-circle', activeIcon: 'add-circle' },
  { id: 'music', label: 'Music', icon: 'musical-notes-outline', activeIcon: 'musical-notes' },
  { id: 'profile', label: 'Profile', icon: 'person-outline', activeIcon: 'person' },
];

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom || 8 }]}>
      <BlurView intensity={80} tint="light" style={styles.blurContainer}>
        <View style={styles.tabsContainer}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const isUpload = tab.id === 'upload';

            if (isUpload) {
              return (
                <TouchableOpacity
                  key={tab.id}
                  style={styles.uploadButton}
                  onPress={() => onTabChange(tab.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.uploadIconContainer}>
                    <Ionicons name={tab.icon} size={32} color={COLORS.white} />
                  </View>
                </TouchableOpacity>
              );
            }

            return (
              <TouchableOpacity
                key={tab.id}
                style={styles.tab}
                onPress={() => onTabChange(tab.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isActive ? tab.activeIcon : tab.icon}
                  size={24}
                  color={isActive ? COLORS.electricCoral : COLORS.gray[400]}
                />
                <Text
                  style={[
                    styles.label,
                    isActive && styles.activeLabel,
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
    backgroundColor: 'transparent',
  },
  blurContainer: {
    overflow: 'hidden',
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 8,
    paddingHorizontal: 8,
    backgroundColor: Platform.OS === 'android' ? COLORS.white : 'transparent',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  label: {
    fontFamily: FONTS.inter.medium,
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray[400],
    marginTop: 4,
  },
  activeLabel: {
    color: COLORS.electricCoral,
  },
  uploadButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    marginTop: -20,
  },
  uploadIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.electricCoral,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.electricCoral,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default BottomNavigation;
