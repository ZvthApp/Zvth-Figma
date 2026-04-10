import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS, FONTS } from '../constants';

interface AppLogoProps {
  size?: number;
  showText?: boolean;
}

export const AppLogo: React.FC<AppLogoProps> = ({ size = 80, showText = true }) => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../../assets/zvth_logo.jpeg')} 
        style={[styles.logoImage, { width: size, height: size, borderRadius: size * 0.3 }]} 
        resizeMode="cover"
      />
      {showText && <Text style={styles.brandName}>Zvth</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoImage: {
    backgroundColor: COLORS.white,
  },
  brandName: {
    fontSize: 24,
    fontFamily: FONTS.poppins.bold,
    color: COLORS.gray[900],
    marginTop: 12,
  },
});
