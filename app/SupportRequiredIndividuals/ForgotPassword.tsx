import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Dimensions,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

import TopQuarterCircle from '../../components/TopQuarterCircle';
import BottomQuarterCircle from '../../components/BottomQuarterCircle';

const { height } = Dimensions.get('window');

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleSendLink = () => {
    // 1) Email alanının boş olmamasını kontrol ediyorum
    if (!email.trim()) {
      Alert.alert('Hata', 'Lütfen email adresinizi girin.');
      return;
    }

    // 2) Yazılan metnin gerçekten email formatında olup olmadığını kontrol ediyorum
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      Alert.alert('Geçersiz Email', 'Lütfen geçerli bir email adresi girin.');
      return;
    }

    console.log('Şifre sıfırlama isteği:', email);

    // 3) Daha sonra burada backend’e (Django) istek gönderilecek ve gerçek email gönderimi yapılacak

    // 4) Başarılı işlemden sonra kullanıcıya bilgi verip yönlendiriyorum
    Alert.alert(
      'Email gönderildi',
      'Şifre sıfırlama bağlantısı email adresinize gönderildi.',
      [
        {
          text: 'Tamam',
          onPress: () =>
            router.push('/SupportRequiredIndividuals/ForgotPasswordInfo'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Üst çeyrek daire */}
      <View style={styles.topCircleWrapper}>
        <TopQuarterCircle />
      </View>

      {/* Alt çeyrek daire */}
      <View style={styles.bottomCircleWrapper}>
        <BottomQuarterCircle />
      </View>

      {/* Sayfanın ana içeriği */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo alanı */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/logoplanbuddy.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Başlık */}
        <Text style={styles.title}>Şifre Sıfırlama</Text>

        {/* Açıklama metni */}
        <Text style={styles.subtitle}>
          Şifrenizi sıfırlamak için hesabınıza bağlı{'\n'}
          email adresini girin.
        </Text>

        {/* Email giriş alanı */}
        <View style={styles.fieldContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email adresi"
            placeholderTextColor="#C4C4C4"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <Text style={styles.helperText}>
          Lütfen kayıtlı e-postanızı girin
        </Text>

        {/* Şifre sıfırlama bağlantısı gönderme butonu */}
        <TouchableOpacity style={styles.primaryButton} onPress={handleSendLink}>
          <Text style={styles.primaryButtonText}>
            Şifre sıfırlama bağlantısını gönder
          </Text>
        </TouchableOpacity>

        {/* Geri dön linki */}
        <TouchableOpacity
          style={styles.backTextButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>Geri dön</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },

  // Arkaplandaki çeyrek daireler
  topCircleWrapper: {
    position: 'absolute',
    top: -20,
    left: -2,
    zIndex: 0,
  },
  bottomCircleWrapper: {
    position: 'absolute',
    right: -2,
    bottom: -20,
    zIndex: 0,
  },

  // Scroll içeriği
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingTop: height * 0.17,
    paddingBottom: 20,
    zIndex: 1,
  },

  // Logo stili
  logoContainer: {
    alignItems: 'center',
    marginBottom: 70,
  },
  logo: {
    width: 210,
    height: 65,
  },

  // Başlık ve açıklama metni
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3C7E',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 20,
  },

  // Email giriş alanı
  fieldContainer: {
    marginBottom: 8,
  },
  input: {
    width: '100%',
    height: 48,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#333',
  },
  helperText: {
    fontSize: 12,
    color: '#888',
    marginBottom: 20,
  },

  // Gönderme butonu
  primaryButton: {
    width: '100%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#AAB4D4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  // Geri dön linki
  backTextButton: {
    marginTop: 10,
    paddingHorizontal: 10,
  },
  backText: {
    color: '#2F3C7E',
    fontSize: 15,
    textDecorationLine: 'underline',
    fontWeight: '600',
    textAlign: 'center',
  },
});
