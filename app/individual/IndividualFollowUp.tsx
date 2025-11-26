import BottomQuarterCircle from '@/components/BottomQuarterCircle';
import CustomWeekCalendar from '@/components/CustomWeekCalendar';
import PlusButton from '@/components/PlusButton';
import TaskForm from '@/components/TaskForm';
import TopQuarterCircle from '@/components/TopQuarterCircle';
import dayjs from 'dayjs';
import 'dayjs/locale/tr';
import { router } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'react-native-paper';
dayjs.locale('tr');

export default function IndividualFollowUp() {
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [headerDate, setHeaderDate] = useState(() => dayjs(selectedDate));
  const [taskFormVisible, setTaskFormVisible] = useState(false);
  const [selectedAnim, setSelectedAnim] = useState<string | null>(null);
  const events = useMemo(
    () => [
      { id: '1', date: dayjs().format('YYYY-MM-DD'), start: '08:00', end: '08:05', title: 'Dişini Fırçala' },
      { id: '2', date: dayjs().format('YYYY-MM-DD'), start: '10:00', end: '10:30', title: 'Kahvaltı' },
      { id: '3', date: dayjs().add(1, 'day').format('YYYY-MM-DD'), start: '14:00', end: '15:00', title: 'Oyun Zamanı' },
    ],
    []
  );

  const openTaskForm = () => setTaskFormVisible(true);
  const closeTaskForm = () => setTaskFormVisible(false);
  const handleTaskSubmit = (data: {
    title: string;

    details: string;

    date: Date;
    timeStart?: { hours: number; minutes: number } | null;
    timeEnd?: { hours: number; minutes: number } | null;
    selectedAnim?: string | null;
  }) => {
    console.log('[New Task]', data);
    // burada gönderilen veriyi state'e ekleyebilir veya API çağrısı yapabilirsiniz
    closeTaskForm();
  };

  const selectedEvents = events.filter(e => e.date === selectedDate);

  const handleDayPress = useCallback((d: { dateString: string }) => {
    setSelectedDate(d.dateString);
    setHeaderDate(dayjs(d.dateString));
  }, []);

  const handleVisibleMonthsChange = useCallback((months: any[]) => {
    console.log('[Parent] visibleMonthsChange', months);
    if (!months || months.length === 0) return;
    const m = months[0];
    const monthDate = m?.dateString
      ? dayjs(m.dateString)
      : dayjs(new Date(m.year, (m.month ?? m.monthNumber) - 1, 1));
    setHeaderDate(monthDate);
  }, []);

  const openProfile = () => {
    console.log('Open profile'); // replace with navigation (router.push or navigation.navigate)
    router.push('/Profile');
  };

  return (
    <SafeAreaView style={styles.container}>
      <TopQuarterCircle style={styles.TopQuarterCircle} />
      <View style={styles.headerWrap}>
        <Pressable onPress={openProfile} style={styles.profileBtn}>
          <Avatar.Image size={40} source={require('../../assets/images/icon.png')} />
        </Pressable>
        <Text style={styles.title}>
          <Text style={styles.monthText}>{headerDate.format('MMMM').toUpperCase()} </Text>
          <Text style={styles.yearText}>{headerDate.format('YYYY')}</Text>
        </Text>
      </View>

      <CustomWeekCalendar
        date={selectedDate}
        onDayPress={handleDayPress}
        onVisibleMonthsChange={handleVisibleMonthsChange} // forward visible-months callback
      />

      <FlatList
        data={selectedEvents}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => <Text style={styles.empty}>Seçili günde görev yok</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.time}>{item.start} - {item.end}</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
          </View>
        )}
      />
      <View style={styles.PlusButton}>
        <PlusButton style={styles.PlusButton} onPress={openTaskForm} />
      </View>
      <Modal
        visible={taskFormVisible}
        animationType="slide"
        transparent
        onRequestClose={closeTaskForm}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <TaskForm
              onClose={closeTaskForm}
              onSubmit={handleTaskSubmit}
              selectedAnim={selectedAnim} />
          </View>
        </View>
      </Modal>
      <BottomQuarterCircle style={styles.BottomQuarterCircle} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  profileBtn: {
    position: 'absolute',
    right: 16,
    top: 6,
    zIndex: 20,
  },
  headerWrap: { paddingTop: 12, paddingHorizontal: 16, alignItems: 'center', marginTop: 24, position: 'relative', left: -80, bottom: -50 },
  title: { fontFamily: 'Roboto', fontSize: 35, fontWeight: '700', textTransform: 'uppercase' },
  monthText: { color: '#4B297E' },
  yearText: { color: '#474463' },
  listContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 60, marginTop: 150 },
  card: { backgroundColor: '#F6F0FA', borderLeftWidth: 6, borderLeftColor: '#7B4FA0', borderRadius: 12, padding: 12, marginBottom: 10 },
  time: { color: '#7B4FA0', fontWeight: '600', marginBottom: 6 },
  cardTitle: { color: '#3E216E', fontWeight: '700' },
  empty: { textAlign: 'center', color: '#888', marginTop: 20 },
  TopQuarterCircle: {
    position: 'absolute',
    left: -40,
    top: 0,
  },
  BottomQuarterCircle: {
    position: 'absolute',
    right: -40,
    bottom: 0,
  },
  PlusButton: {
    zIndex: 10,
    position: 'absolute',
    bottom: 20,
    right: 10,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
});