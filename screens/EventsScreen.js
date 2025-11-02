import React from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import useFetchEvents from '../hooks/useFetchEvents';
import EventItem from '../components/EventItem';

export default function EventsScreen({ navigation }) {
  const { events, loading } = useFetchEvents();

  function goToDetails(event) {
    navigation.push('EventDetails', { id: event.id, title: event.title, event });
  }

  if (loading) {
    return (
      <View style={[styles.center, { flex: 1 }]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => <EventItem event={item} onPress={goToDetails} />}
        contentContainerStyle={{ padding: 12, paddingBottom: 60 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center' }
});
