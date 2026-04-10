import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { COLORS, FONTS } from '../constants';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface FeedPostProps {
  id: number;
  username: string;
  avatar: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  time: string;
  category: string;
  onComment?: () => void;
  onShare?: () => void;
}

export function FeedPost({
  username,
  avatar,
  image,
  caption,
  likes,
  comments,
  time,
  category,
  onComment,
  onShare,
}: FeedPostProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(typeof likes === 'string' ? parseFloat(likes)*1000 : likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  return (
    <View style={styles.container}>
      {/* Post header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image source={{ uri: avatar }} style={styles.avatar} />
          <View style={styles.userText}>
            <Text style={styles.username} numberOfLines={1}>{username}</Text>
            <Text style={styles.time}>{time}</Text>
          </View>
        </View>
        <View style={styles.rightHeader}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
          <TouchableOpacity style={styles.moreButton}>
            <Ionicons name="ellipsis-vertical" size={20} color={COLORS.gray[600]} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Post image */}
      <TouchableOpacity activeOpacity={1}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: image }} style={styles.postImage} />
        </View>
      </TouchableOpacity>

      {/* Action buttons */}
      <View style={styles.actionsBox}>
        <View style={styles.leftActions}>
          <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
            <Ionicons 
              name={isLiked ? "heart" : "heart-outline"} 
              size={26} 
              color={isLiked ? COLORS.electricCoral : COLORS.gray[900]} 
            />
            <Text style={styles.actionCount}>{likeCount >= 1000 ? (likeCount/1000).toFixed(1)+'k' : likeCount}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={onComment}>
            <Ionicons name="chatbubble-outline" size={24} color={COLORS.gray[900]} />
            <Text style={styles.actionCount}>{comments}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={onShare}>
            <Ionicons name="paper-plane-outline" size={24} color={COLORS.gray[900]} />
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity style={styles.actionButton} onPress={handleSave}>
          <Ionicons 
            name={isSaved ? "bookmark" : "bookmark-outline"} 
            size={24} 
            color={isSaved ? COLORS.electricCoral : COLORS.gray[900]} 
          />
        </TouchableOpacity>
      </View>

      {/* Caption */}
      <View style={styles.captionBox}>
        <Text style={styles.captionText}>
          <Text style={styles.usernameBold}>{username}</Text> {caption}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 8,
    borderBottomColor: COLORS.gray[50],
    paddingBottom: 16,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userText: {
    flex: 1,
  },
  username: {
    fontSize: 15,
    fontFamily: FONTS.inter.semiBold,
    color: COLORS.gray[900],
  },
  time: {
    fontSize: 12,
    fontFamily: FONTS.inter.regular,
    color: COLORS.gray[500],
  },
  rightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 159, 74, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: COLORS.electricCoral,
    fontSize: 12,
    fontFamily: FONTS.inter.medium,
  },
  moreButton: {
    padding: 4,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: COLORS.gray[100],
  },
  postImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  actionsBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionCount: {
    fontSize: 14,
    fontFamily: FONTS.inter.medium,
    color: COLORS.gray[900],
  },
  captionBox: {
    paddingHorizontal: 16,
  },
  captionText: {
    fontSize: 14,
    fontFamily: FONTS.inter.regular,
    color: COLORS.gray[800],
    lineHeight: 20,
  },
  usernameBold: {
    fontFamily: FONTS.inter.semiBold,
    color: COLORS.gray[900],
  },
});
