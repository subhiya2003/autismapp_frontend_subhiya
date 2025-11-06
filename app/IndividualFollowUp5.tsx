import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  CalendarContainer,
  CalendarHeader,
  CalendarBody,
  DeepPartial,
  ThemeConfigs,
} from '@howljs/calendar-kit';
import { View, Text, StyleSheet } from 'react-native';
import dayjs from 'dayjs';
import 'dayjs/locale/tr';

dayjs.locale('tr');

const theme: DeepPartial<ThemeConfigs> = {
  colors: {
    primary: '#7B4FA0',
    background: 'transparent',
    surface: 'transparent',
    border: 'transparent',
  },
  nowIndicatorColor: 'transparent',
  headerBorderColor: 'transparent',
  dayBarBorderColor: 'transparent',
  hourBorderColor: 'transparent',
  calendarBackground: 'transparent',
  weekendBackgroundColor: 'transparent',
  hourBackgroundColor: 'transparent',
  hourTextStyle: { color: '#555', fontSize: 12 } as any,
  calendarBodyContainer: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  } as any,
  dayBarContainer: { 
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
  } as any,
  eventContainerStyle: {
    backgroundColor: '#C088D3',
    borderRadius: 8,
    padding: 15,
    minHeight: 100,
    width: 320,
    marginHorizontal: 10,
    marginVertical: 6,
  } as any,
};

export default function DailyCalendar() {
  const calendarRef = useRef<any>(null);
  const [month, setMonth] = useState(dayjs().format('MMMM'));
  const [year, setYear] = useState(dayjs().year());
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));

  // 🔹 Doğru formatta event'ler
  const allEvents = [
    // Bugün (Salı)
    {
      id: '1',
      title: 'Sabah Egzersizi',
      start: { 
        dateTime: dayjs().hour(8).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().hour(8).minute(30).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#B77ECF',
    },
    {
      id: '2',
      title: 'Kahvaltı',
      start: { 
        dateTime: dayjs().hour(9).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().hour(10).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#9B59B6',
    },
    {
      id: '3',
      title: 'Oyun Zamanı',
      start: { 
        dateTime: dayjs().hour(15).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().hour(16).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#8E44AD',
    },
    // Yarın (Çarşamba)
    {
      id: '4',
      title: 'Matematik Dersi',
      start: { 
        dateTime: dayjs().add(1, 'day').hour(10).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().add(1, 'day').hour(11).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#A569BD',
    },
    {
      id: '5',
      title: 'Resim Yapma',
      start: { 
        dateTime: dayjs().add(1, 'day').hour(14).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().add(1, 'day').hour(15).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#BB8FCE',
    },
    // Perşembe
    {
      id: '6',
      title: 'Spor Aktivitesi',
      start: { 
        dateTime: dayjs().add(2, 'day').hour(11).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().add(2, 'day').hour(12).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#D7BDE2',
    },
    {
      id: '7',
      title: 'Kitap Okuma',
      start: { 
        dateTime: dayjs().add(2, 'day').hour(19).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().add(2, 'day').hour(20).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#B77ECF',
    },
    // Cuma
    {
      id: '8',
      title: 'Sanat Dersi',
      start: { 
        dateTime: dayjs().add(3, 'day').hour(13).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().add(3, 'day').hour(14).minute(30).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#9B59B6',
    },
    // Cumartesi
    {
      id: '9',
      title: 'Bahçe İşleri',
      start: { 
        dateTime: dayjs().add(4, 'day').hour(9).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().add(4, 'day').hour(10).minute(30).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#8E44AD',
    },
    {
      id: '10',
      title: 'Film İzleme',
      start: { 
        dateTime: dayjs().add(4, 'day').hour(20).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().add(4, 'day').hour(22).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#A569BD',
    },
    // Pazar
    {
      id: '11',
      title: 'Parka Gitme',
      start: { 
        dateTime: dayjs().add(5, 'day').hour(15).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: { 
        dateTime: dayjs().add(5, 'day').hour(17).minute(0).toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      color: '#BB8FCE',
    },
  ];

  // Seçili güne göre event'leri filtrele
  const filteredEvents = allEvents.filter(event => {
    const eventDate = dayjs(event.start.dateTime).format('YYYY-MM-DD');
    return eventDate === selectedDate;
  });

  const renderEvent = useCallback((event: any) => (
    <View style={[styles.eventBox, { backgroundColor: event.color }]}>
      <Text style={styles.eventTitle}>{event.title}</Text>
      <Text style={styles.eventTime}>
        {dayjs(event.start.dateTime).format('HH:mm')} -{' '}
        {dayjs(event.end.dateTime).format('HH:mm')}
      </Text>
    </View>
  ), []);

  const renderHour = useCallback(({ hourStr }: { hourStr: string }) => (
    <View style={styles.hourRow}>
      <Text style={styles.hourText}>{hourStr}</Text>
    </View>
  ), []);

  // Güne tıklama handler'ı
  const onPressDayNumber = useCallback((date: Date) => {
    const dateStr = dayjs(date).format('YYYY-MM-DD');
    console.log('Seçilen tarih:', dateStr);
    setSelectedDate(dateStr);
  }, []);

  // 🔹 Ay değişimini izleme
  useEffect(() => {
    const interval = setInterval(() => {
      const visibleStart = calendarRef.current?.getVisibleStart?.();
      if (visibleStart) {
        const d = dayjs(visibleStart);
        const newMonth = d.format('MMMM').toUpperCase();
        const newYear = d.year();
        if (newMonth !== month || newYear !== year) {
          setMonth(newMonth);
          setYear(newYear);
        }
      }
    }, 500);
    return () => clearInterval(interval);
  }, [month, year]);

  return (
    <View style={styles.safe}>
      <Text style={styles.header}>{`${month} ${year}`}</Text>
      <CalendarContainer
        ref={calendarRef}
        numberOfDays={7}
        scrollByDay={false}
        events={filteredEvents}
        theme={theme}
        start={480} // 08:00
        end={1320} // 22:00
        hourWidth={100}
        onPressDayNumber={onPressDayNumber}
      >
        <CalendarHeader />
        <CalendarBody renderEvent={renderEvent} renderHour={renderHour} />
      </CalendarContainer>
      
      {/* Debug bilgisi */}
      <View style={styles.debugContainer}>
        <Text style={styles.debugText}>
          Seçili: {dayjs(selectedDate).format('dddd, DD MMMM')} | {filteredEvents.length} görev
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff', paddingTop: 60 },
  header: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
    color: '#5E3480',
  },
  hourRow: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hourText: { color: '#777', fontSize: 12 },
  eventBox: {
    flex: 1,
    borderRadius: 6,
    padding: 12,
    justifyContent: 'center',
    minHeight: 90,
    width: '100%',
  },
  eventTitle: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: 16,
    marginBottom: 6,
    lineHeight: 20,
  },
  eventTime: { 
    color: '#F9F9F9', 
    fontSize: 13,
    fontWeight: '500',
  },
  debugContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 10,
    borderRadius: 8,
  },
  debugText: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
  },
});
