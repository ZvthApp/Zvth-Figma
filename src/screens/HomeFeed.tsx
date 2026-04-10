import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { COLORS, FONTS } from '../constants';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EventStories } from '../components/EventStories';
import { FeedPost } from '../components/FeedPost';

const mockPosts = [
  {
    id: 1,
    username: 'alex_dancer',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100',
    caption: 'Loving the new dance studio vibe! 💃✨ #dance #vibes',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600',
    likes: 1200,
    comments: 84,
    time: '2 hours ago',
    category: 'Dance'
  },
  {
    id: 2,
    username: 'creative_minds',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100',
    caption: 'Just finished this new piece. What do you guys think? 🎨',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600',
    likes: 856,
    comments: 42,
    time: '4 hours ago',
    category: 'Art'
  },
];

export const HomeFeed = () => {
  const renderHeader = () => (
    <View>
      <View style={styles.topHeader}>
        <Text style={styles.logoText}>Zvth</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.gray[900]} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="chatbubble-ellipses-outline" size={24} color={COLORS.gray[900]} />
          </TouchableOpacity>
        </View>
      </View>

      <EventStories />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={mockPosts}
        ListHeaderComponent={renderHeader}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <FeedPost {...item} />
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  logoText: {
    fontSize: 28,
    fontFamily: FONTS.poppins.bold,
    color: COLORS.electricCoral,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 15,
  },
  iconButton: {
    padding: 2,
  },
});
