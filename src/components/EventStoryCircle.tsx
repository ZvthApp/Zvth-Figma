import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../constants';

interface EventStoryCircleProps {
  id: number;
  title: string;
  startTime: string;
  category: string;
  status: "live" | "upcoming" | "completed";
  minutesLeft?: number;
  minutesAgo?: number;
  index?: number;
  onClick?: () => void;
}

export function EventStoryCircle({
  title,
  status,
  minutesLeft,
  minutesAgo,
  startTime,
  onClick,
}: EventStoryCircleProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "live": return '#22c55e'; // green-500
      case "upcoming": return '#ef4444'; // red-500
      case "completed": return COLORS.gray[400];
      default: return COLORS.gray[400];
    }
  };

  const getTimeText = () => {
    if (status === "live" && minutesLeft) return `${minutesLeft}m left`;
    if (status === "upcoming" && minutesLeft) {
      const hours = Math.floor(minutesLeft / 60);
      const mins = minutesLeft % 60;
      if (hours > 0) return `in ${hours}h ${mins}m`;
      return `in ${mins}m`;
    }
    if (status === "completed" && minutesAgo) return `${minutesAgo}m ago`;
    return startTime;
  };

  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={onClick}
      activeOpacity={0.8}
    >
      <View style={styles.relativeBox}>
        <View style={[styles.ring, { borderColor: getStatusColor(status) }]}>
          <View style={[styles.innerCircle, { backgroundColor: getStatusColor(status) }]}>
            <Ionicons name="time" size={24} color={COLORS.white} />
          </View>
        </View>
        
        {status === 'live' && (
          <View style={styles.liveIndicator} />
        )}
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={[styles.timeText, { color: getStatusColor(status) }]}>{getTimeText()}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 8,
    width: 70,
  },
  relativeBox: {
    position: 'relative',
  },
  ring: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    padding: 3,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveIndicator: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 16,
    height: 16,
    backgroundColor: '#22c55e',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  textContainer: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 12,
    color: COLORS.gray[900],
    fontFamily: FONTS.inter.medium,
    textAlign: 'center',
  },
  timeText: {
    fontSize: 10,
    fontFamily: FONTS.inter.regular,
    marginTop: 2,
  },
});
