import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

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
  return (
    <ThemeProvider value={DefaultTheme}>
      {/* headerShown: false -> Tüm sayfalarda üstteki varsayılan başlığı gizler */}
      <Stack screenOptions={{ headerShown: false }}>
        
        {/* --- Ana Sayfalar (Giriş, Profil vb.) --- */}
        <Stack.Screen name="Splash" />
        <Stack.Screen name="RoleSelection" />
        <Stack.Screen name="Profile" />

        {/* --- Destek Gereksinimi Olan Bireyler */}
        <Stack.Screen name="SupportRequiredIndividuals/RegisterOrLogin" />
        <Stack.Screen name="SupportRequiredIndividuals/ForgotPassword" />
        <Stack.Screen name="SupportRequiredIndividuals/ForgotPasswordInfo" />
        <Stack.Screen name="SupportRequiredIndividuals/VerifyCode" />
        <Stack.Screen name="SupportRequiredIndividuals/CreateNewPassword" />
        <Stack.Screen name="SupportRequiredIndividuals/AddResponsiblePerson" />
        <Stack.Screen name="SupportRequiredIndividuals/Login" />
        <Stack.Screen name="SupportRequiredIndividuals/Register" />
        <Stack.Screen name="SupportRequiredIndividuals/PasswordUpdated" /> 

        {/* --- Bireysel Sayfaları --- */}
        <Stack.Screen name="individual/IndividualFollowUp" />
        <Stack.Screen name="individual/IndividualRegisterOrLogin" />
        <Stack.Screen name="individual/IndividualRegister" />
        <Stack.Screen name="individual/IndividualLogin" />

        {/* --- Ebeveyn / Öğretmen Sayfaları --- */}
        <Stack.Screen name="parent/ResponsiblePersonRegisterOrLogin" />
        <Stack.Screen name="parent/ResponsiblePersonRegister" />
        <Stack.Screen name="parent/ResponsiblePersonLogin" />
        


        {/* --- Modal ve Diğerleri --- */}
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        
      </Stack>

      <StatusBar hidden={true} />
    </ThemeProvider>
  );
}