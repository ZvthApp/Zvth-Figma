import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { COLORS, FONTS } from '../constants';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const mockFeatured = [
  { id: 1, title: 'Midnight City', artist: 'Neon Pulse', image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400' },
  { id: 2, title: 'Ocean Waves', artist: 'Aqua Soul', image: 'https://images.unsplash.com/photo-1459749411177-042180ce3300?w=400' },
];

export const MusicPlayer = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Music</Text>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color={COLORS.gray[900]} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Artists</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredContent}>
            {mockFeatured.map((item) => (
              <TouchableOpacity key={item.id} style={styles.featuredCard}>
                <Image source={{ uri: item.image }} style={styles.featuredImage} />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.8)']}
                  style={styles.featuredOverlay}
                >
                  <Text style={styles.featuredTitle}>{item.title}</Text>
                  <Text style={styles.featuredArtist}>{item.artist}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.playerContainer}>
          <View style={styles.nowPlaying}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200' }} 
              style={styles.albumArt} 
            />
            <View style={styles.songInfo}>
              <Text style={styles.songTitle}>Summer Vibe</Text>
              <Text style={styles.artistName}>Lofy Beats</Text>
            </View>
            <TouchableOpacity style={styles.playButton}>
              <Ionicons name="play" size={24} color={COLORS.white} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
            <View style={styles.timeRow}>
              <Text style={styles.timeText}>1:24</Text>
              <Text style={styles.timeText}>3:45</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending Playlists</Text>
          <View style={styles.playlistGrid}>
            {[1, 2, 3, 4].map((item) => (
              <TouchableOpacity key={item} style={styles.playlistItem}>
                <View style={[styles.playlistArt, { backgroundColor: COLORS.gray[100] }]}>
                  <Ionicons name="musical-notes" size={30} color={COLORS.electricCoral} />
                </View>
                <Text style={styles.playlistName}>Party Mix {item}</Text>
                <Text style={styles.playlistCount}>24 Songs</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: FONTS.poppins.bold,
    color: COLORS.gray[900],
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: FONTS.poppins.semiBold,
    color: COLORS.gray[900],
    paddingHorizontal: 25,
    marginBottom: 15,
  },
  featuredContent: {
    paddingHorizontal: 20,
  },
  featuredCard: {
    width: width * 0.7,
    height: 180,
    marginHorizontal: 5,
    borderRadius: 20,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    padding: 20,
    justifyContent: 'flex-end',
  },
  featuredTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontFamily: FONTS.poppins.bold,
  },
  featuredArtist: {
    color: COLORS.white,
    fontSize: 14,
    opacity: 0.8,
  },
  playerContainer: {
    margin: 20,
    backgroundColor: COLORS.gray[900],
    borderRadius: 25,
    padding: 20,
  },
  nowPlaying: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  albumArt: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  songInfo: {
    flex: 1,
    marginLeft: 15,
  },
  songTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontFamily: FONTS.poppins.semiBold,
  },
  artistName: {
    color: COLORS.gray[400],
    fontSize: 14,
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.electricCoral,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    marginTop: 20,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
  },
  progressFill: {
    width: '40%',
    height: '100%',
    backgroundColor: COLORS.electricCoral,
    borderRadius: 2,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  timeText: {
    color: COLORS.gray[500],
    fontSize: 12,
  },
  playlistGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
  },
  playlistItem: {
    width: (width - 60) / 2,
    marginHorizontal: 7.5,
    marginBottom: 20,
  },
  playlistArt: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  playlistName: {
    fontSize: 14,
    fontFamily: FONTS.inter.semiBold,
    color: COLORS.gray[900],
  },
  playlistCount: {
    fontSize: 12,
    color: COLORS.gray[500],
  },
});
