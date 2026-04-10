import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Section } from '@components/common/Section';
import { EventRow } from '@components/common/EventRow';
import { useEvents } from '@hooks/useEvents';

export const UpcomingEvents: React.FC = () => {
  const router = useRouter();
  const { events } = useEvents(3);

  return (
    <Section title="Upcoming" onSeeAll={() => router.push('/events')}>
      <View>
        {events.map((event) => (
          <EventRow
            key={event.id}
            event={event}
            onPress={() => router.push(`/events/${event.id}`)}
          />
        ))}
      </View>
    </Section>
  );
};
