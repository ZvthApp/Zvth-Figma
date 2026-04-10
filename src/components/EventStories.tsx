import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { EventStoryCircle } from './EventStoryCircle';
import { COLORS } from '../constants';

export interface Event {
  id: number;
  title: string;
  startTime: string;
  category: string;
  status: "live" | "upcoming" | "completed";
  minutesLeft?: number;
  minutesAgo?: number;
}

export const mockEvents: Event[] = [
  { id: 1, title: "Live Singing", startTime: "12:00 PM", category: "Music", status: "live", minutesLeft: 35 },
  { id: 2, title: "Dance Show", startTime: "1:00 PM", category: "Dance", status: "upcoming", minutesLeft: 45 },
  { id: 3, title: "Art Contest", startTime: "2:00 PM", category: "Art", status: "upcoming", minutesLeft: 105 },
  { id: 4, title: "Comedy", startTime: "11:00 AM", category: "Comedy", status: "completed", minutesAgo: 25 },
  { id: 5, title: "Photo Hunt", startTime: "3:00 PM", category: "Photo", status: "upcoming", minutesLeft: 165 },
  { id: 6, title: "Rap Battle", startTime: "4:00 PM", category: "Music", status: "upcoming", minutesLeft: 225 },
];

export function EventStories() {
  const handleEventClick = (title: string, status: string) => {
    // In a real app we might trigger a Toast here or navigate
    console.log(`Clicked event: ${title} (${status})`);
  };

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={mockEvents}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.scrollContent}
        renderItem={({ item, index }) => (
          <EventStoryCircle
            {...item}
            index={index}
            onClick={() => handleEventClick(item.title, item.status)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[100],
    paddingVertical: 12,
  },
  scrollContent: {
    paddingHorizontal: 8,
  },
});