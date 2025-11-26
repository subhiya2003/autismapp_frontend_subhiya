import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { LocaleConfig } from 'react-native-calendars';

LocaleConfig.locales['tr'] = {
  monthNames: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
  monthNamesShort: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
  dayNames: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
  dayNamesShort: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
};
LocaleConfig.defaultLocale = 'tr';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" />
        <Stack.Screen name="RoleSelection" />
        <Stack.Screen name="./individual/IndividualFollowUp" />
        <Stack.Screen name="./individual/IndividualRegisterOrLogin" />
        <Stack.Screen name="./individual/IndividualRegister" />
        <Stack.Screen name="./individual/IndividualLogin" />
        <Stack.Screen name="./parent/ResponsiblePersonRegisterOrLogin" />
        <Stack.Screen name="./parent/ResponsiblePersonRegister" />
        <Stack.Screen name="./parent/ResponsiblePersonLogin" />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        <Stack.Screen name="Profile" />
      </Stack>

      <StatusBar hidden={true} />
    </ThemeProvider>
  );
}
