import React, { useRef } from 'react';
import { View, StyleSheet, FlatList, Dimensions, Image, Text, TouchableOpacity } from 'react-native';
import { COLORS, FONTS } from '../constants';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const mockFilms = [
  {
    id: 1,
    user: 'cinematic_vibe',
    caption: 'Tokyo night street vibes. 🌃✨ #tokyo #cinematic',
    video: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800',
    likes: '45.2k',
    comments: '1.2k',
  },
  {
    id: 2,
    user: 'nature_explorer',
    caption: 'Lost in the mountains of Switzerland. 🏔️🌲 #nature #travel',
    video: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    likes: '82.1k',
    comments: '2.5k',
  },
];

export const ShortFilms = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={mockFilms}
        keyExtractor={(item) => item.id.toString()}
        pagingEnabled
        vertical
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.filmContainer}>
            <Image source={{ uri: item.video }} style={styles.videoPlaceholder} />
            
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              style={styles.overlay}
            >
              <View style={styles.content}>
                <View style={styles.bottomSection}>
                  <View style={styles.textSection}>
                    <Text style={styles.username}>@{item.user}</Text>
                    <Text style={styles.caption}>{item.caption}</Text>
                  </View>
                  
                  <View style={styles.sideActions}>
                    <TouchableOpacity style={styles.actionItem}>
                      <View style={styles.iconCircle}>
                        <Ionicons name="heart" size={30} color={COLORS.white} />
                      </View>
                      <Text style={styles.actionLabel}>{item.likes}</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.actionItem}>
                      <View style={styles.iconCircle}>
                        <Ionicons name="chatbubble-ellipses" size={28} color={COLORS.white} />
                      </View>
                      <Text style={styles.actionLabel}>{item.comments}</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.actionItem}>
                      <View style={styles.iconCircle}>
                        <Ionicons name="share-social" size={28} color={COLORS.white} />
                      </View>
                      <Text style={styles.actionLabel}>Share</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </LinearGradient>

            <View style={styles.topHeader}>
              <Text style={styles.headerTitle}>Films</Text>
              <TouchableOpacity>
                <Ionicons name="search" size={24} color={COLORS.white} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  filmContainer: {
    width: width,
    height: height,
  },
  videoPlaceholder: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: height * 0.4,
    justifyContent: 'flex-end',
    paddingBottom: 100,
  },
  content: {
    paddingHorizontal: 20,
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  textSection: {
    flex: 1,
    marginRight: 20,
  },
  username: {
    color: COLORS.white,
    fontSize: 18,
    fontFamily: FONTS.poppins.bold,
    marginBottom: 8,
  },
  caption: {
    color: COLORS.white,
    fontSize: 14,
    fontFamily: FONTS.inter.regular,
    lineHeight: 20,
  },
  sideActions: {
    gap: 20,
    alignItems: 'center',
  },
  actionItem: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  actionLabel: {
    color: COLORS.white,
    fontSize: 12,
    fontFamily: FONTS.inter.medium,
  },
  topHeader: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    alignItems: 'center',
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontFamily: FONTS.poppins.bold,
  },
});
