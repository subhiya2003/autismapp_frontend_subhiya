import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button, FlatList } from 'react-native';

export default function App() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDay, setSelectedDay] = useState(1); // 1=Pzt, 7=Paz

  // 🔹 Haftalık görev verisi
  const tasks = [
    { id: '1', day: 1, time: '08:00 - 08:05', title: '🦷 Dişini Fırçala', desc: 'Sabah rutini', color: '#BFA2DB' },
    { id: '2', day: 2, time: '09:00 - 10:00', title: '☕ Kahvaltı', desc: 'Meyve ve süt', color: '#D7BDE2' },
    { id: '3', day: 3, time: '15:00 - 16:30', title: '🎨 Oyun Zamanı', desc: 'Arkadaşlarla eğlence', color: '#C39BD3' },
    { id: '4', day: 4, time: '19:00 - 20:00', title: '📖 Kitap Okuma', desc: 'Yatmadan önce hikaye', color: '#E8DAEF' },
  ];

  const weekDays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cts', 'Paz'];
  const filtered = tasks.filter((t) => t.day === selectedDay);

  // 🔹 Takvimi gösteren fonksiyon
  const showWeeklyCalendar = () => setShowCalendar(true);

  // 🔹 Takvimi kapatan fonksiyon
  const hideWeeklyCalendar = () => setShowCalendar(false);

  return (
    <View style={styles.container}>
      {!showCalendar ? (
        <Button title="📅 Haftalık Takvimi Göster" onPress={showWeeklyCalendar} color="#7B4FA0" />
      ) : (
        <View style={{ flex: 1 }}>
          {/* Kapat butonu */}
          <TouchableOpacity style={styles.closeBtn} onPress={hideWeeklyCalendar}>
            <Text style={styles.closeText}>❌ Kapat</Text>
          </TouchableOpacity>

          {/* 🗓 Gün başlıkları */}
          <View style={styles.weekRow}>
            {weekDays.map((day, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSelectedDay(index + 1)}
                style={[
                  styles.dayBox,
                  selectedDay === index + 1 && styles.dayBoxSelected,
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    selectedDay === index + 1 && styles.dayTextSelected,
                  ]}
                >
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* 📋 Görev listesi */}
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingTop: 20 }}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Bu gün için görev yok 🌤️</Text>
            }
            renderItem={({ item }) => (
              <View style={[styles.taskCard, { backgroundColor: item.color }]}>
                <Text style={styles.timeText}>{item.time}</Text>
                <Text style={styles.titleText}>{item.title}</Text>
                <Text style={styles.descText}>{item.desc}</Text>
              </View>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', paddingHorizontal: 20 },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  dayBox: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  dayBoxSelected: {
    backgroundColor: '#7B4FA0',
  },
  dayText: {
    fontSize: 15,
    color: '#4A2C7A',
    fontWeight: '600',
  },
  dayTextSelected: {
    color: '#fff',
  },
  taskCard: {
    marginHorizontal: 10,
    marginBottom: 14,
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
  },
  timeText: {
    color: '#5E3480',
    fontWeight: '600',
    marginBottom: 4,
    fontSize: 13,
  },
  titleText: {
    color: '#3D206B',
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 4,
  },
  descText: {
    color: '#555',
    fontSize: 14,
    lineHeight: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 40,
    fontStyle: 'italic',
  },
  closeBtn: {
    alignSelf: 'flex-end',
    padding: 10,
    margin: 10,
    backgroundColor: '#EDE3F7',
    borderRadius: 8,
  },
  closeText: {
    color: '#7B4FA0',
    fontWeight: '700',
  },
});
