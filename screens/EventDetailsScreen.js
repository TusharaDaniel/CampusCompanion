import React from 'react';
import { View, Text, Image, StyleSheet, Button, ScrollView } from 'react-native';

export default function EventDetailsScreen({ route, navigation }) {
  // route.params includes id, title and event (we passed event object too)
  const { id, title, event } = route.params;
  const e = event || {};

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: e.imageUrl }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{e.title || title}</Text>
        <Text style={styles.date}>{new Date(e.dateISO).toLocaleString()}</Text>
        <Text style={styles.desc}>{e.description}</Text>

        <View style={styles.meta}>
          <Text style={styles.metaText}>Route Params:</Text>
          <Text style={styles.metaTextSmall}>id: {id}</Text>
          <Text style={styles.metaTextSmall}>title: {title}</Text>
        </View>

        <View style={{ marginTop: 12 }}>
          <Button title="Back" onPress={() => navigation.goBack()} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width: '100%', height: 220 },
  content: { padding: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  date: { marginTop: 6, color: '#666' },
  desc: { marginTop: 12, fontSize: 16, lineHeight: 22 },
  meta: { marginTop: 16, padding: 8, borderRadius: 8, backgroundColor: '#f0f0f0' },
  metaText: { fontWeight: '700' },
  metaTextSmall: { color: '#333' }
});
