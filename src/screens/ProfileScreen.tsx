import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions, FlatList } from 'react-native';
import { COLORS, FONTS, FONT_SIZES } from '../constants';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const mockUser = {
  name: 'Alex Johnson',
  username: '@alex_dancer',
  bio: 'Professional dancer & choreographer. 💃\nSpreading vibes one move at a time.',
  avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200',
  followers: '24.5k',
  following: '842',
  talents: ['Dance', 'Choreography'],
};

const mockMedia = [
  { id: 1, type: 'video', thumbnail: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300' },
  { id: 2, type: 'video', thumbnail: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=300' },
  { id: 3, type: 'video', thumbnail: 'https://images.unsplash.com/photo-1551632432-c7d419d0a4fb?w=300' },
  { id: 4, type: 'video', thumbnail: 'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=300' },
  { id: 5, type: 'video', thumbnail: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=300' },
  { id: 6, type: 'video', thumbnail: 'https://images.unsplash.com/photo-1537815749002-de6a533c64db?w=300' },
];

export const ProfileScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="settings-outline" size={24} color={COLORS.gray[900]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{mockUser.username}</Text>
        <TouchableOpacity>
          <Ionicons name="share-outline" size={24} color={COLORS.gray[900]} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileInfo}>
          <LinearGradient
            colors={[COLORS.electricCoral + '20', COLORS.neonOrange + '20']}
            style={styles.avatarContainer}
          >
            <Image source={{ uri: mockUser.avatar }} style={styles.avatar} />
          </LinearGradient>
          
          <Text style={styles.name}>{mockUser.name}</Text>
          <Text style={styles.bio}>{mockUser.bio}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{mockUser.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{mockUser.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>

          <View style={styles.talentsRow}>
            {mockUser.talents.map((talent, index) => (
              <View key={index} style={styles.talentBadge}>
                <Text style={styles.talentText}>{talent}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity style={styles.activeTab}>
            <Ionicons name="grid" size={20} color={COLORS.electricCoral} />
            <View style={styles.activeIndicator} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.inactiveTab}>
            <Ionicons name="bookmark-outline" size={20} color={COLORS.gray[400]} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.inactiveTab}>
            <Ionicons name="heart-outline" size={20} color={COLORS.gray[400]} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={mockMedia}
          numColumns={3}
          scrollEnabled={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.mediaItem}>
              <Image source={{ uri: item.thumbnail }} style={styles.mediaImage} />
              <View style={styles.mediaOverlay}>
                <Ionicons name="play" size={16} color={COLORS.white} />
              </View>
            </TouchableOpacity>
          )}
        />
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
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: FONTS.inter.semiBold,
    color: COLORS.gray[900],
  },
  profileInfo: {
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 20,
  },
  avatarContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    padding: 5,
    marginBottom: 15,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  name: {
    fontSize: 22,
    fontFamily: FONTS.poppins.bold,
    color: COLORS.gray[900],
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: COLORS.gray[600],
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray[50],
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    width: 80,
  },
  statNumber: {
    fontSize: 18,
    fontFamily: FONTS.poppins.semiBold,
    color: COLORS.gray[900],
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.gray[500],
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.gray[200],
  },
  talentsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 25,
  },
  talentBadge: {
    backgroundColor: COLORS.electricCoral + '15',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
  },
  talentText: {
    color: COLORS.electricCoral,
    fontSize: 12,
    fontFamily: FONTS.inter.medium,
  },
  editButton: {
    width: '100%',
    height: 50,
    backgroundColor: COLORS.gray[900],
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  editButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontFamily: FONTS.poppins.semiBold,
  },
  tabContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[100],
  },
  activeTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15,
  },
  inactiveTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 40,
    height: 3,
    backgroundColor: COLORS.electricCoral,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  mediaItem: {
    width: width / 3,
    height: width / 3,
    padding: 1,
  },
  mediaImage: {
    width: '100%',
    height: '100%',
  },
  mediaOverlay: {
    position: 'absolute',
    top: 5,
    right: 5,
  },
});
