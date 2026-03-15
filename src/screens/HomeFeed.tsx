import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Dimensions } from 'react-native';
import { COLORS, FONTS, FONT_SIZES } from '../constants';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const mockStories = [
  { id: 1, user: 'Your Story', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' },
  { id: 2, user: 'alex_d', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100' },
  { id: 3, user: 'sarah.j', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
  { id: 4, user: 'creative_cat', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100' },
];

const mockPosts = [
  {
    id: 1,
    user: 'alex_dancer',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100',
    content: 'Loving the new dance studio vibe! 💃✨ #dance #vibes',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600',
    likes: '1.2k',
    comments: 84,
  },
  {
    id: 2,
    user: 'creative_minds',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100',
    content: 'Just finished this new piece. What do you guys think? 🎨',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600',
    likes: 856,
    comments: 42,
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

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={mockStories}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.storiesContainer}
        renderItem={({ item }) => (
          <View style={styles.storyWrapper}>
            <View style={styles.storyRing}>
              <Image source={{ uri: item.image }} style={styles.storyImage} />
            </View>
            <Text style={styles.storyUser} numberOfLines={1}>{item.user}</Text>
          </View>
        )}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={mockPosts}
        ListHeaderComponent={renderHeader}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.postContainer}>
            <View style={styles.postHeader}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={styles.postUserInfo}>
                <Text style={styles.username}>{item.user}</Text>
                <Text style={styles.time}>2 hours ago</Text>
              </View>
              <TouchableOpacity>
                <Ionicons name="ellipsis-horizontal" size={20} color={COLORS.gray[400]} />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.postContent}>{item.content}</Text>
            
            <Image source={{ uri: item.image }} style={styles.postImage} />
            
            <View style={styles.postActions}>
              <View style={styles.leftActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="heart-outline" size={24} color={COLORS.gray[900]} />
                  <Text style={styles.actionText}>{item.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="chatbubble-outline" size={24} color={COLORS.gray[900]} />
                  <Text style={styles.actionText}>{item.comments}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="paper-plane-outline" size={24} color={COLORS.gray[900]} />
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <Ionicons name="bookmark-outline" size={24} color={COLORS.gray[900]} />
              </TouchableOpacity>
            </View>
          </View>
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
  storiesContainer: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  storyWrapper: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  storyRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: COLORS.electricCoral,
    padding: 2,
    marginBottom: 6,
  },
  storyImage: {
    width: '100%',
    height: '100%',
    borderRadius: 31,
  },
  storyUser: {
    fontSize: 12,
    fontFamily: FONTS.inter.medium,
    color: COLORS.gray[700],
    width: 70,
    textAlign: 'center',
  },
  postContainer: {
    marginBottom: 20,
    borderBottomWidth: 8,
    borderBottomColor: COLORS.gray[50],
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  postUserInfo: {
    flex: 1,
  },
  username: {
    fontSize: 15,
    fontFamily: FONTS.inter.semiBold,
    color: COLORS.gray[900],
  },
  time: {
    fontSize: 12,
    color: COLORS.gray[400],
  },
  postContent: {
    paddingHorizontal: 15,
    paddingBottom: 12,
    fontSize: 15,
    color: COLORS.gray[800],
    lineHeight: 22,
    fontFamily: FONTS.inter.regular,
  },
  postImage: {
    width: '100%',
    height: width,
    backgroundColor: COLORS.gray[100],
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
  },
  leftActions: {
    flexDirection: 'row',
    gap: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    fontFamily: FONTS.inter.medium,
    color: COLORS.gray[900],
  },
});
