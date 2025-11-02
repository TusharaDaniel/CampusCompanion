import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, Button, StyleSheet, FlatList, TouchableOpacity, Platform, Alert, ToastAndroid
} from 'react-native';

export default function NotesScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [notes, setNotes] = useState([]);
  const descRef = useRef(null);

  function validate() {
    return title.trim().length >= 3 && description.trim().length >= 10;
  }

  function handleSave() {
    if (!validate()) return;
    const newNote = { id: Date.now().toString(), title: title.trim(), description: description.trim() };
    setNotes((s) => [newNote, ...s]);
    setTitle(''); setDescription('');
    // Platform feedback
    if (Platform.OS === 'android') {
      ToastAndroid.show('Note saved', ToastAndroid.SHORT);
    } else {
      Alert.alert('Note saved');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add / Edit Note</Text>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        returnKeyType="next"
        onSubmitEditing={() => descRef.current?.focus()}
        style={styles.input}
      />
      {title && title.trim().length < 3 && <Text style={styles.error}>Title must be at least 3 characters</Text>}
      <TextInput
        ref={descRef}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        style={[styles.input, { minHeight: 80 }]}
      />
      {description && description.trim().length < 10 && (
        <Text style={styles.error}>Description must be at least 10 characters</Text>
      )}

      <Button title="Save Note" onPress={handleSave} disabled={!validate()} />

      <Text style={styles.savedHeading}>Saved Notes</Text>
      <FlatList
        data={notes}
        keyExtractor={(n) => n.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.noteCard}>
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text style={styles.noteDesc}>{item.description}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={{ color: '#666' }}>No notes yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 6, backgroundColor: '#fff'
  },
  error: { color: '#c00', marginBottom: 6 },
  savedHeading: { fontSize: 16, marginTop: 12, marginBottom: 6 },
  noteCard: { padding: 10, borderRadius: 8, backgroundColor: '#f8f8f8', marginVertical: 6 },
  noteTitle: { fontWeight: '600' },
  noteDesc: { marginTop: 4, color: '#444' }
});
