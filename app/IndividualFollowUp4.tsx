import BottomQuarterCircle from '@/components/BottomQuarterCircle';
import TopQuarterCircle from '@/components/TopQuarterCircle';
import Event from '@/components/Event';
import {
  CalendarContainer,
  CalendarHeader,
  CalendarBody,
  DeepPartial,
  ThemeConfigs,

} from '@howljs/calendar-kit';
import React, { useRef, useEffect, useState, useCallback } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/tr';
import { StyleSheet, View, Text } from 'react-native';

dayjs.locale('tr');

const customTheme: DeepPartial<ThemeConfigs> = {
  colors: {
    border: 'transparent',
    background: 'transparent',
    surface: 'transparent',
    primary: '#2F3C7E',
  },
  nowIndicatorColor: 'transparent',
  headerBorderColor: 'transparent',
  dayBarBorderColor: 'transparent',
  hourBorderColor: 'transparent',
  calendarBackground: 'transparent',
  weekendBackgroundColor: 'transparent',
  dayBarContainer: { backgroundColor: 'transparent' } as any,
  hourBackgroundColor: 'transparent',
  hourTextStyle: {
    color: '#666',
    fontSize: 12,
    fontWeight: '400',
  } as any,
  calendarBodyContainer: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    width: '100%',
    height: '100%',
  } as any,
  eventContainerStyle: {
    minHeight: 60,
    maxHeight: 100,
    width: '90%',
    backgroundColor: '#A5A3C7',
    borderRadius: 8,
    padding: 8,
    marginVertical: 6,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  } as any,
  dayNumberContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderColor: '#2F3C7E',
    borderWidth: 2,
  } as any,
  todayNumberContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#2F3C7E',
    borderColor: '#2F3C7E',
    borderWidth: 2,
  } as any,
  hourSize: 60, // Saat sütunu genişliği
};

export default function IndividualFollowUp4() {
  const calendarRef = useRef<any>(null);
  const [month, setMonth] = useState(dayjs().format('MMMM'));
  const [year, setYear] = useState(dayjs().year());
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [events, setEvents] = useState([
    // PAZARTESİ
    {
      id: '1',
      title: 'Dişini Fırçala',
      start: { dateTime: dayjs().startOf('week').hour(8).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').hour(8).minute(45).toISOString() },
      color: '#A5A3C7',
    },
    {
      id: '2',
      title: 'Sabah Kahvaltısı',
      start: { dateTime: dayjs().startOf('week').hour(9).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').hour(10).minute(0).toISOString() },
      color: '#4285F4',
    },
    // SALI
    {
      id: '3',
      title: 'Matematik Dersi',
      start: { dateTime: dayjs().startOf('week').add(1, 'day').hour(9).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(1, 'day').hour(10).minute(30).toISOString() },
      color: '#34A853',
    },
    {
      id: '4',
      title: 'Öğle Yemeği',
      start: { dateTime: dayjs().startOf('week').add(1, 'day').hour(12).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(1, 'day').hour(13).minute(0).toISOString() },
      color: '#FBBC05',
    },
    // ÇARŞAMBA
    {
      id: '5',
      title: 'Spor Yapmak',
      start: { dateTime: dayjs().startOf('week').add(2, 'day').hour(10).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(2, 'day').hour(11).minute(30).toISOString() },
      color: '#EA4335',
    },
    {
      id: '6',
      title: 'Kitap Okuma',
      start: { dateTime: dayjs().startOf('week').add(2, 'day').hour(16).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(2, 'day').hour(17).minute(0).toISOString() },
      color: '#9C27B0',
    },
    // PERŞEMBE
    {
      id: '7',
      title: 'Sanat Dersi',
      start: { dateTime: dayjs().startOf('week').add(3, 'day').hour(9).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(3, 'day').hour(10).minute(30).toISOString() },
      color: '#FF5722',
    },
    {
      id: '8',
      title: 'Arkadaşlarla Oyun',
      start: { dateTime: dayjs().startOf('week').add(3, 'day').hour(16).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(3, 'day').hour(17).minute(30).toISOString() },
      color: '#607D8B',
    },
    // CUMA
    {
      id: '9',
      title: 'Müze Gezisi',
      start: { dateTime: dayjs().startOf('week').add(4, 'day').hour(10).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(4, 'day').hour(12).minute(0).toISOString() },
      color: '#795548',
    },
    {
      id: '10',
      title: 'Ailenle Yemek',
      start: { dateTime: dayjs().startOf('week').add(4, 'day').hour(18).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(4, 'day').hour(19).minute(30).toISOString() },
      color: '#E91E63',
    },
    // CUMARTESİ
    {
      id: '11',
      title: 'Bahçe İşleri',
      start: { dateTime: dayjs().startOf('week').add(5, 'day').hour(9).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(5, 'day').hour(10).minute(0).toISOString() },
      color: '#4CAF50',
    },
    {
      id: '12',
      title: 'Film İzleme',
      start: { dateTime: dayjs().startOf('week').add(5, 'day').hour(14).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(5, 'day').hour(16).minute(0).toISOString() },
      color: '#3F51B5',
    },
    {
      id: '13',
      title: 'Pizza Yapmak',
      start: { dateTime: dayjs().startOf('week').add(5, 'day').hour(18).minute(30).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(5, 'day').hour(19).minute(30).toISOString() },
      color: '#FF9800',
    },
    // PAZAR
    {
      id: '14',
      title: 'Uyku Düzeni',
      start: { dateTime: dayjs().startOf('week').add(6, 'day').hour(9).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(6, 'day').hour(10).minute(0).toISOString() },
      color: '#673AB7',
    },
    {
      id: '15',
      title: 'Parka Gitme',
      start: { dateTime: dayjs().startOf('week').add(6, 'day').hour(15).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(6, 'day').hour(17).minute(0).toISOString() },
      color: '#009688',
    },
    {
      id: '16',
      title: 'Hafta Değerlendirmesi',
      start: { dateTime: dayjs().startOf('week').add(6, 'day').hour(19).minute(0).toISOString() },
      end: { dateTime: dayjs().startOf('week').add(6, 'day').hour(20).minute(0).toISOString() },
      color: '#FFC107',
    },
  ]);

  // Seçili güne göre event'leri filtrele
  const filteredEvents = events.filter(event => {
    const eventDate = dayjs(event.start.dateTime).format('YYYY-MM-DD');
    console.log('Event date:', eventDate, 'Selected date:', selectedDate); // debug için
    return eventDate === selectedDate;
  });

  const renderEvent = useCallback((event: any) => {
    console.log('Rendering event:', event);
    return (
      <Event
        id={event.id}
        title={event.title}
        color={event.color}
        startTime={dayjs(event.start.dateTime).format('HH:mm')}
        endTime={dayjs(event.end.dateTime).format('HH:mm')}
      />
    );
  }, []);

  const renderHour = useCallback((props: any) => {
    console.log('renderHour props:', props);
    const { hourStr } = props;
    return (
      <View style={styles.hourContainer}>
        <Text style={styles.hourText}>{hourStr}</Text>
      </View>
    );
  }, []);

  // Güne tıklama handler'ı
  const onPressDayNumber = useCallback((date: Date) => {
    const dateStr = dayjs(date).format('YYYY-MM-DD');
    console.log('Seçilen tarih:', dateStr);
    setSelectedDate(dateStr);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const visibleStart = calendarRef.current?.getVisibleStart?.();
      if (visibleStart) {
        const d = dayjs(visibleStart);
        const newMonth = d.format('MMMM').toUpperCase();
        const newYear = d.year();

        if (newMonth !== month || newYear !== year) {
          console.log('📅 Yeni görünür tarih:', d.format('YYYY-MM-DD'));
          setMonth(newMonth);
          setYear(newYear);
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, [month, year]);

  return (
    <View style={styles.safe}>
      <View style={styles.container}>
        <TopQuarterCircle style={styles.TopQuarterCircle} />
        <View style={styles.monthYearContainer}>
          <Text style={styles.monthText}>{month}</Text>
          <Text style={styles.yearText}> {year}</Text>
        </View>

        <CalendarContainer
          ref={calendarRef}
          numberOfDays={7}
          scrollByDay={false}
          theme={customTheme}
          events={filteredEvents}
          hourWidth={60}
          start={480}
          end={1320}
          overlapEventsSpacing={30}
          eventSpacing={30}
          onPressDayNumber={onPressDayNumber}
        >
          <CalendarHeader />
          <CalendarBody renderEvent={renderEvent} renderHour={renderHour} />
        </CalendarContainer>

        {/* Debug bilgisi */}
        <View style={styles.debugInfo}>
          <Text style={styles.debugText}>
            {dayjs(selectedDate).format('dddd')} - {filteredEvents.length} görev
          </Text>
          {filteredEvents.map(event => (
            <Text key={event.id} style={styles.debugText}>
              {dayjs(event.start.dateTime).format('HH:mm')} - {event.title}
            </Text>
          ))}
        </View>

        <BottomQuarterCircle style={styles.BottomQuarterCircle} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: {
    flex: 1,
    paddingHorizontal: 8,
    paddingTop: 16,
    marginLeft: -70,
    marginTop: -20,
    position: 'relative',
  },
  monthYearContainer: {
    position: 'absolute',
    left: 100,
    top: 100,
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  monthText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#E5E3BF',
  },
  yearText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#474463',
  },
  hourContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    marginLeft: 5,
  },
  hourText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '400',
    textAlign: 'center',
  },
  TopQuarterCircle: {},
  BottomQuarterCircle: {
    position: 'absolute',
    right: -40,
    bottom: 0,
  },
  debugInfo: {
    position: 'absolute',
    bottom: 150,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 10,
    borderRadius: 5,
  },
  debugText: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
  },
});