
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

export default function Login() {
  const router = useRouter();

  // Form alanları için stateler
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Giriş yap butonuna basıldığında çalışacak fonksiyon
  const handleLogin = () => {
    console.log('LOGIN:', { fullName, password });

    // Boş alan kontrolü
    if (!fullName.trim() || !password) {
      Alert.alert('Eksik Bilgi', 'Lütfen tüm alanları doldurun.');
      return;
    }

    // Şifre kuralları (kayıt sayfasıyla aynı kurallar)
    const isValidLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumberOrSymbol = /[0-9!@#$%^&*(),.?":{}|<>]/.test(password);

    if (!isValidLength || !hasUppercase || !hasLowercase || !hasNumberOrSymbol) {
      Alert.alert('Hatalı Şifre', 'Lütfen geçerli bir şifre giriniz.');
      return;
    }

    // NOT: Burada şimdilik sadece temel kontrol yapıyoruz.
    // Gerçek projede burada backend ile kullanıcı doğrulaması yapılacak.

    // Geçici olarak: giriş başarılı kabul edilip sorumlu kişi ekleme sayfasına gidiliyor
    router.push('/SupportRequiredIndividuals/AddResponsiblePerson');
  };

  // Şifremi unuttum linkine tıklandığında
  const handleForgotPassword = () => {
    router.push('/SupportRequiredIndividuals/ForgotPassword');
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

      {/* Sayfanın scroll içeriği */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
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
        <Text style={styles.title}>Bağlı Kişi İçin Giriş Yap</Text>

        {/* Ad Soyad alanı */}
        <View style={styles.fieldContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ad Soyad"
            placeholderTextColor="#C4C4C4"
            value={fullName}
            onChangeText={setFullName}
          />
        </View>

        {/* Şifre alanı + göz ikonu */}
        <View style={styles.passwordWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Şifre"
            placeholderTextColor="#C4C4C4"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />

          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(prev => !prev)}
          >
            <Image
              source={
                showPassword
                  ? require('../../assets/icons/eye-off.png')
                  : require('../../assets/icons/eye.png')
              }
              style={styles.eyeIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Giriş Yap butonu */}
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Giriş Yap</Text>
        </TouchableOpacity>

        {/* Şifrenizi Unuttunuz mu ? linki */}
        <TouchableOpacity
          style={styles.forgotButton}
          onPress={handleForgotPassword}
        >
          <Text style={styles.forgotText}>Şifrenizi Unuttunuz mu ?</Text>
        </TouchableOpacity>

        {/* Geri dön linki */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>Geri dön</Text>
        </TouchableOpacity>

        {/* Tasarım için ekstra boşluk */}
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

  /** Arkaplandaki çeyrek dairelerin konumu */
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

  /** Scroll içeriğinin stil ayarları */
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingTop: height * 0.17,
    paddingBottom: 20,
    zIndex: 1,
  },

  /** Logo stili */
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 210,
    height: 65,
  },

  /** Başlık stili */
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3C7E',
    textAlign: 'center',
    marginBottom: 30,
  },

  fieldContainer: {
    marginBottom: 15,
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

  /** Şifre alanı + göz ikonu  */
  passwordWrapper: {
    position: 'relative',
    marginBottom: 25,
  },
  eyeButton: {
    position: 'absolute',
    right: 14,
    top: 11,
    padding: 4,
  },
  eyeIcon: {
    width: 22,
    height: 22,
    tintColor: '#2F3C7E',
  },

  /** Giriş Yap butonu stili */
  loginButton: {
    width: '100%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#AAB4D4',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  /** Şifrenizi Unuttunuz mu ? link stili */
  forgotButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  forgotText: {
    color: '#2F3C7E',
    fontSize: 14,
    textDecorationLine: 'underline',
    fontWeight: '500',
  },

  /** Geri dön link stili */
  backButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  backText: {
    color: '#2F3C7E',
    fontSize: 15,
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
});
