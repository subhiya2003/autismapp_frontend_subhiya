import React, { useRef, useState } from 'react';
import {
  CalendarContainer,
  CalendarHeader,
  DeepPartial,
  ThemeConfigs,
} from '@howljs/calendar-kit';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import dayjs from 'dayjs';
import 'dayjs/locale/tr';
import { Ionicons } from '@expo/vector-icons';

dayjs.locale('tr');

const theme: DeepPartial<ThemeConfigs> = {
  colors: {
    primary: '#7B4FA0',
    background: 'transparent',
    surface: 'transparent',
    border: 'transparent',
  },
  headerBorderColor: 'transparent',
  calendarBackground: 'transparent',
};

export default function IndividualFollowUp() {
  const calendarRef = useRef<any>(null);
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));

  const PIXELS_PER_MINUTE = 2; // 1 dakika => 2px
  const MIN_TASK_HEIGHT = 50;

  // 🔹 Örnek etkinlikler
  const tasks = [
    {
      id: '1',
      title: 'Dişini Fırçala',
      start: '08:00',
      end: '08:05',
      icon: 'md-tooth-outline',
      color: '#A6A9D2',
    },
    {
      id: '2',
      title: 'Test wawasan kebangsaan di Dusun Wakanda',
      start: '16:00',
      end: '17:00',
      icon: 'md-book-outline',
      color: '#B2B5D8',
    },
  ];

  const renderTask = ({ item }: { item: any }) => {
    // süreyi hesapla (aynı gün içinde olduğunu varsayıyoruz)
    const startDT = dayjs(`${selectedDate}T${item.start}`);
    const endDT = dayjs(`${selectedDate}T${item.end}`);
    let durationMin = endDT.diff(startDT, 'minute');
    if (durationMin <= 0) durationMin = 1;
    const height = Math.max(MIN_TASK_HEIGHT, durationMin * PIXELS_PER_MINUTE);

    return (
      <View style={[styles.taskCard, { backgroundColor: item.color, height }]}>
        <View style={styles.taskTimeRow}>
          <Text style={styles.taskTime}>{item.start}</Text>
          <Text style={styles.taskTime}>{item.end}</Text>
        </View>
        <View style={styles.taskContentRow}>
          <Ionicons name={item.icon as any} size={22} color="#fff" style={{ marginRight: 10 }} />
          <Text style={styles.taskTitle}>{item.title}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.safe}>
      {/* Üst başlık */}
      <View style={styles.topRow}>
        <Text style={styles.monthText}>EKİM</Text>
        <Text style={styles.yearText}>2025</Text>
        <Image
          source={{
            uri: 'https://randomuser.me/api/portraits/women/44.jpg',
          }}
          style={styles.profileImage}
        />
      </View>

      {/* Mini takvim (haftalık görünüm) */}
      <CalendarContainer
        ref={calendarRef}
        numberOfDays={7}
        scrollByDay={false}
        theme={theme}
      >
        <CalendarHeader />
      </CalendarContainer>

      {/* Zaman çizelgesi */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 15 }}
      />

      {/* Saat çizgisi (örnek) */}
      <View style={styles.hourLabels}>
        <Text style={styles.hourLabel}>08.00</Text>
        <Text style={styles.hourLabel}>08.05</Text>
        <Text style={styles.hourLabel}>16.00</Text>
      </View>

      {/* Sağ alttaki + butonu */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  monthText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#D5D3A8',
    marginRight: 8,
  },
  yearText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3C3360',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 'auto',
  },
  taskCard: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  taskTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  taskTime: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  taskContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
  hourLabels: {
    position: 'absolute',
    left: 15,
    top: 210,
  },
  hourLabel: {
    color: '#6F6F6F',
    fontSize: 12,
    marginVertical: 50,
  },
  fab: {
    position: 'absolute',
    bottom: 40,
    right: 30,
    backgroundColor: '#7B4FA0',
    width: 55,
    height: 55,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
