import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

import TopQuarterCircle from '../../components/TopQuarterCircle';
import BottomQuarterCircle from '../../components/BottomQuarterCircle';

const { height } = Dimensions.get('window');

export default function ForgotPasswordInfo() {
  const router = useRouter();

  // Doğrulama kodunu tekrar gönderme işlemi
  const handleResendCode = () => {
    // İleride burada backend (Django) ile gerçek entegrasyon yapacağım:
    // - Kullanıcının email bilgisini backend'e göndereceğim
    // - Backend yeni doğrulama kodu üretip mail olarak iletecek

    Alert.alert('Gönderildi', 'Doğrulama kodu tekrar gönderildi.');

    // Kod gönderildikten sonra kullanıcıyı "Kod Doğrulama" sayfasına yönlendiriyorum
    router.push('/SupportRequiredIndividuals/VerifyCode');
  };

  // Kullanıcı email adresini değiştirmek isterse
  const handleChangeEmail = () => {
    // Tekrar email girdiği ekrana geri götürüyorum
    router.push('/SupportRequiredIndividuals/ForgotPassword');
  };

  // Geri dön (bir önceki ekrana)
  const handleBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Üst ve alt çeyrek daireler */}
      <View style={styles.topCircleWrapper}>
        <TopQuarterCircle />
      </View>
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

        {/* Kullanıcıya bilgi veren açıklama metni */}
        <Text style={styles.description}>
          Şifrenizi sıfırlamak için doğrulama kodu içeren bir email
          alacaksınız. Lütfen gelen kutunuzu kontrol edin.
        </Text>

        {/* Doğrulama kodunu yeniden gönder butonu */}
        <TouchableOpacity style={styles.primaryButton} onPress={handleResendCode}>
          <Text style={styles.primaryButtonText}>
            Doğrulama Kodunu Yeniden Gönder
          </Text>
        </TouchableOpacity>

        {/* Email adresini değiştirme linki */}
        <TouchableOpacity style={styles.linkButton} onPress={handleChangeEmail}>
          <Text style={styles.linkText}>Email Adresini Değiştir</Text>
        </TouchableOpacity>

        {/* Geri dön linki */}
        <TouchableOpacity style={styles.linkButton} onPress={handleBack}>
          <Text style={styles.linkText}>Geri dön</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // Ana sayfa container'ı
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },

  // Üst çeyrek dairenin konumu
  topCircleWrapper: {
    position: 'absolute',
    top: -20,
    left: -2,
    zIndex: 0,
  },

  // Alt çeyrek dairenin konumu
  bottomCircleWrapper: {
    position: 'absolute',
    right: -2,
    bottom: -20,
    zIndex: 0,
  },

  // Scroll alanının düzeni
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingTop: height * 0.17,
    paddingBottom: 20,
    zIndex: 1,
  },

  // Logo alanı ve boyutları
  logoContainer: {
    alignItems: 'center',
    marginBottom: 90, // logodan aşağıyı biraz açtım
  },
  logo: {
    width: 210,
    height: 65,
  },

  // Başlık stili
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3C7E',
    textAlign: 'center',
    marginBottom: 20,
  },

  // Açıklama metni stili
  description: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },

  // Ana buton (mor-gri buton)
  primaryButton: {
    width: '100%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#AAB4D4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },

  linkButton: {
    alignItems: 'center',
    marginTop: 5,
  },
  linkText: {
    color: '#2F3C7E',
    fontSize: 17,
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
});
