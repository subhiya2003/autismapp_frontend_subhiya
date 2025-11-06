import BottomQuarterCircle from '@/components/BottomQuarterCircle';
import TopQuarterCircle from '@/components/TopQuarterCircle';
import {
  CalendarContainer,
  CalendarHeader,
  CalendarBody,
  DeepPartial,
  ThemeConfigs,
} from '@howljs/calendar-kit';
import React, { useRef, useEffect, useState } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/tr';
import { StyleSheet, View, Text } from 'react-native';

dayjs.locale('tr');

const customTheme: DeepPartial<ThemeConfigs> = {
  colors: {
    border: 'transparent',
    background: 'transparent',
    surface: 'transparent',
    primary: '#2F3C7E', // gün butonları için ana renk
  },
  nowIndicatorColor: 'transparent',
  headerBorderColor: 'transparent',
  dayBarBorderColor: 'transparent',
  hourBorderColor: 'transparent',
  dayBarContainer: { 
    backgroundColor: 'transparent',
    height: 200,  // dayBar container yüksekliği,
    borderWidth: 2,

  } as any,
  hourBackgroundColor: 'transparent',
  hourTextStyle: { color: 'transparent', lineHeight: 0, height: 0 } as any,
  // gün butonları için border rengi
  dayNumberContainer: {
    width:42,
    height:42,
    borderRadius: 21,
    borderColor: '#2F3C7E',
    borderWidth: 2,
  } as any,
  todayNumberContainer: {
    width:42,
    height:42,
    borderRadius: 21,
    backgroundColor: '#2F3C7E',
    borderColor: '#2F3C7E',
    borderWidth: 2,
  } as any,
};

export default function IndividualFollowUp3() {
  const calendarRef = useRef<any>(null);
  const [month, setMonth] = useState(dayjs().format('MMMM'));
  const [year, setYear] = useState(dayjs().year());

  // 🔹 Her 0.5 saniyede bir görünür tarihi kontrol et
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
        >
          <CalendarHeader />
          <CalendarBody />
        </CalendarContainer>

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
  calendar: { flex: 1, overflow: 'visible' },
  TopQuarterCircle: {},
  BottomQuarterCircle: {
    position: 'absolute',
    right: -40,
    bottom: 0,
  },
});
