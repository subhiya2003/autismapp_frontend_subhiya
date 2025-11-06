import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
// import LottieView from 'lottie-react-native'; // image ile ilgili satır - yorumlandı
import PaperDatePicker from './DatePickerModal';
import PaperTimePicker from './TimePickerModal';


type Props = {
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    details: string;
    date: Date;
    timeStart?: { hours: number; minutes: number } | null;
    timeEnd?: { hours: number; minutes: number } | null;
    selectedAnim?: string | null;
  }) => void;
  selectedAnim?: string | null;
  openLottiePicker?: () => void;
};

export default function TaskForm({ onClose, onSubmit, selectedAnim, openLottiePicker }: Props) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [date, setDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);

  const [timeStartVisible, setTimeStartVisible] = useState(false);
  const [timeEndVisible, setTimeEndVisible] = useState(false);

  const [timeStart, setTimeStart] = useState<{ hours: number; minutes: number } | null>(null);
  const [timeEnd, setTimeEnd] = useState<{ hours: number; minutes: number } | null>(null);

  // show handlers already present: use these
  const showTimeStartPicker = () => setTimeStartVisible(true);
  const hideTimeStartPicker = () => setTimeStartVisible(false);
  const showTimeEndPicker = () => setTimeEndVisible(true);
  const hideTimeEndPicker = () => setTimeEndVisible(false);

  const handleTimeStartConfirm = ({ hours, minutes }: { hours: number; minutes: number }) => {
    setTimeStart({ hours, minutes });
    hideTimeStartPicker();
  };

  const handleTimeEndConfirm = ({ hours, minutes }: { hours: number; minutes: number }) => {
    setTimeEnd({ hours, minutes });
    hideTimeEndPicker();
  };

  const canSubmit = useMemo(() => title.trim().length > 0, [title]);

  const getAnimSource = () => {
    switch (selectedAnim) {
      case '1': return require('../assets/animations/cat.json');
      case '2': return require('../assets/animations/coffee.json');
      case '3': return require('../assets/animations/music.json');
      case '4': return require('../assets/animations/smile.json');
      default:  return require('../assets/animations/plus.json');
    }
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit({ title, details, date, timeStart, timeEnd, selectedAnim });
    // reset
    setTitle(''); setDetails(''); setTimeStart(null); setTimeEnd(null);
  };

  const showDatePicker = () => {
    setIsDatePickerVisible(true);
  };

  const hideDatePicker = () => setIsDatePickerVisible(false);

  // paper-dates onConfirm payload => { date: Date } (single mode)
  const handleDateConfirm = (payload: any) => {
    const picked: Date | undefined = payload?.date ?? (payload instanceof Date ? payload : undefined);
    if (picked) {
      setSelectedDate(picked);
      setDate(picked);
    }
    hideDatePicker();
  };

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Görev Oluştur</Text>
        <Pressable onPress={onClose}>
          {/* <LottieView source={require('../assets/animations/close.json')} autoPlay loop style={styles.icon32} /> */}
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
              {/* örnek tarih alanı (butona dokununca date picker açılır) */}
      <Pressable onPress={() => showDatePicker('date')} style={{ padding: 12 }}>
        <Text style={{ flexDirection: 'row', alignItems: 'center', color: '#2F3C7E' }}>
          <Ionicons name="calendar" size={18} color="#2F3C7E" />
          {' '}
          {selectedDate ? selectedDate.toLocaleDateString() : 'Tarih seçin'}
        </Text>
      </Pressable>

        <View style={styles.row}>


          <View style={styles.timeBoxContainer}>
            <Text style={styles.timeLabel}>Başlangıç</Text>
            <Pressable style={styles.timeBox} onPress={showTimeStartPicker}>
              <Text style={styles.timeValue}>
                {timeStart ? `${timeStart.hours.toString().padStart(2,'0')}:${timeStart.minutes.toString().padStart(2,'0')}` : '-- : --'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.timeBoxContainer}>
            <Text style={styles.timeLabel}>Bitiş</Text>
            <Pressable style={styles.timeBox} onPress={showTimeEndPicker}>
              <Text style={styles.timeValue}>
                {timeEnd ? `${timeEnd.hours.toString().padStart(2,'0')}:${timeEnd.minutes.toString().padStart(2,'0')}` : '-- : --'}
              </Text>
            </Pressable>
          </View>
        </View>

        <Pressable style={[styles.submitBtn, !canSubmit && { opacity: 0.5 }]} disabled={!canSubmit} onPress={handleSubmit}>
          {/* <LottieView source={require('../assets/animations/button.json')} autoPlay loop style={styles.icon28} /> */}
          <Text style={styles.submitText}>Kaydet</Text>
        </Pressable>
      </ScrollView>

      {/* Time Picker Modal – Başlangıç Saati */}
 



      {/* eğer saat seçimi isterseniz: */}
      <Pressable onPress={() => showDatePicker('time')} style={{ padding: 12 }}>
        <Text>Başlangıç saati seç</Text>
      </Pressable>

      {/* DatePickerModal (react-native-paper-dates) - props fixed */}
      <PaperDatePicker
        visible={isDatePickerVisible}
        date={selectedDate ?? date}
        onConfirm={handleDateConfirm}   // expects payload from paper-dates: { date: Date }
        onDismiss={hideDatePicker}
        mode="single"
        locale="tr"
      />
      <PaperTimePicker
        visible={timeStartVisible}
        hours={timeStart?.hours ?? 12}
        minutes={timeStart?.minutes ?? 0}
        onConfirm={handleTimeStartConfirm}
        onDismiss={hideTimeStartPicker}
      />
      <PaperTimePicker
        visible={timeEndVisible}
        hours={timeEnd?.hours ?? 12}
        minutes={timeEnd?.minutes ?? 0}
        onConfirm={handleTimeEndConfirm}
        onDismiss={hideTimeEndPicker}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 25, fontWeight: '800', color: '#2F3C7E' },
  input: {  borderRadius: 10, padding: 10, marginTop: 8,backgroundColor:'#E6E6E6' },
  datePill: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#2F3C7E', borderRadius: 10, padding: 8, marginTop: 10 },
  dateText: { marginLeft: 6, color: '#2F3C7E' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  imageBox: { width: 44, height: 44, borderRadius: 10, borderWidth: 1, borderColor: '#C9D1EA', alignItems: 'center', justifyContent: 'center' },
  timeBoxContainer: {
    width: 120,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
  },
  timeLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  timeBox: {
    width: 103,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#E6E6E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: '#AAB4D4', borderRadius: 10, height: 48, marginTop: 16 },
  submitText: { color: '#fff', fontWeight: '700', marginLeft: 8 },
  // icon28: { width: 28, height: 28 }, // yorumlandı
  // icon32: { width: 32, height: 32 }, // yorumlandı
  icon28: { width: 28, height: 28 },
  icon32: { width: 32, height: 32 },
  timeValue: {
    fontSize: 16,
    color: '#222',
  },
});
