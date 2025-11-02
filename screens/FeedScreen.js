import React, { useRef } from 'react';
import {
  View, Text, StyleSheet, Image, FlatList, Alert, Button, useWindowDimensions
} from 'react-native';
import links from '../data/links.json';
import QuickLinkItem from '../components/QuickLinkItem';
import LegacyClock from '../components/LegacyClock';
import banner from '../assets/banner.png';

export default function FeedScreen() {
  const listRef = useRef(null);
  const { width } = useWindowDimensions();
  const numColumns = width >= 600 ? 2 : 1;

  function handleOpen(link) {
    // Dummy open: show Alert
    Alert.alert('Open Link', `Would open: ${link.url}`);
  }

  return (
    <View style={styles.container}>
      <Image source={banner} style={styles.banner} resizeMode="cover" />
      <View style={styles.headerRow}>
        <Text style={styles.title}>Quick Links</Text>
        <Button title="Scroll to Top" onPress={() => listRef.current?.scrollToOffset({ offset: 0 })} />
      </View>

      <FlatList
        ref={listRef}
        data={links}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <QuickLinkItem item={item} onPress={handleOpen} />}
        style={styles.list}
        contentContainerStyle={{ paddingBottom: 40 }}
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? { justifyContent: 'space-between' } : null}
      />

      <LegacyClock />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  banner: { width: '100%', height: 160, borderRadius: 10, marginBottom: 12 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 18, fontWeight: '700' },
  list: { flex: 1 }
});
