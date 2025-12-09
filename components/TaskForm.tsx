import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

// import PaperDatePicker from './DatePickerModal';
// import PaperTimePicker from './TimePickerModal';

type Props = {
  onClose: () => void;
  onSubmit: (data: any) => void;
  selectedAnim?: string | null;
  openLottiePicker?: () => void;
};

export default function TaskForm({ onClose, onSubmit, selectedAnim, openLottiePicker }: Props) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  
  const handleSubmit = () => {
    onSubmit({ title, details, date: new Date() });
    setTitle('');
    setDetails('');
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Görev Oluştur</Text>
        <Pressable onPress={onClose}>
           <Ionicons name="close" size={24} color="#333" />
        </Pressable>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled">
        <TextInput
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        <TextInput
          placeholder="Details"
          value={details}
          onChangeText={setDetails}
          style={[styles.input, { height: 64 }]}
          multiline
        />

        <Pressable style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>Kaydet</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  title: { fontSize: 25, fontWeight: '800', color: '#2F3C7E' },
  input: { borderRadius: 10, padding: 10, marginTop: 8, backgroundColor: '#E6E6E6' },
  submitBtn: { backgroundColor: '#AAB4D4', borderRadius: 10, height: 48, marginTop: 16, justifyContent: 'center', alignItems: 'center' },
  submitText: { color: '#fff', fontWeight: '700' },
});