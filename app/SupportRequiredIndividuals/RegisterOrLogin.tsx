import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';

// Arkaplandaki üst çeyrek daire
import TopQuarterCircle from '../../components/TopQuarterCircle';
// Arkaplandaki alt çeyrek daire
import BottomQuarterCircle from '../../components/BottomQuarterCircle';

// Ekran yüksekliği
const { height } = Dimensions.get('window');

export default function RegisterOrLogin() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Üstteki çeyrek daire */}
      <View style={styles.topCircleWrapper}>
        <TopQuarterCircle />
      </View>

      {/* Alttaki çeyrek daire */}
      <View style={styles.bottomCircleWrapper}>
        <BottomQuarterCircle />
      </View>

      {/* Sayfanın geri kalan içeriği */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* PlanBuddy logosu */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/logoplanbuddy.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Ana ilustrasyon görseli */}
        <View style={styles.imageContainer}>
          <Image
            source={require('../../assets/images/DestekGereksinimiOlanBirey.png')}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* Başlık */}
        <Text style={styles.title}>
          Destek Gereksinimi Olan{'\n'}Birey
        </Text>

        {/* Giriş ve kayıt butonları */}
        <View style={styles.buttonContainer}>
          {/* Kayıt Ol butonu */}
          <TouchableOpacity
            style={[styles.button, styles.registerButton]}
            onPress={() => router.push('/SupportRequiredIndividuals/Register')}
          >
            <Text style={styles.registerButtonText}>Kayıt Ol</Text>
          </TouchableOpacity>

          {/* Giriş Yap butonu */}
          <TouchableOpacity
            style={[styles.button, styles.loginButton]}
            onPress={() => router.push('/SupportRequiredIndividuals/Login')}
          >
            <Text style={styles.loginButtonText}>Giriş Yap</Text>
          </TouchableOpacity>
        </View>

        {/* Geri dönme butonu  */}
        <TouchableOpacity
          style={styles.backTextButton}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.push('/');
            }
          }}
        >
          <Text style={styles.backText}>Geri dön</Text>
        </TouchableOpacity>

        {/* Sayfanın altında biraz boşluk (daire ile çakışmasın diye) */}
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

  /** Arkaplandaki dairelerin konumları */
  topCircleWrapper: {
    position: 'absolute',
    top: -20,
    left: -2,
    zIndex: 0,
  },
  bottomCircleWrapper: {
    position: 'absolute',
    bottom: -20,
    right: -2,
    zIndex: 0,
  },

  /** Scroll içerik ayarları */
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: height * 0.17, // Üstteki daireden sonra içerik başlasın diye boşluk
    paddingBottom: 20,
    zIndex: 1, // İçerik dairelerin üstünde gözüksün
  },

  /** Logo alanı */
  logoContainer: {
    marginBottom: 60,
    alignItems: 'center',
  },
  logo: {
    width: 210,
    height: 65,
  },

  /** Ilustrasyon alanı */
  imageContainer: {
    marginBottom: 20,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustration: {
    width: 260,
    height: 260,
  },

  /** Başlık kısmı */
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3C7E',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 28,
  },

  /** Butonlar */
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 50,
    gap: 15,
  },
  button: {
    width: '100%',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerButton: {
    backgroundColor: '#AAB4D4',
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  loginButton: {
    backgroundColor: '#2F3C7E',
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  /** Geri dön butonu */
  backTextButton: {
    marginTop: 18,
    marginBottom: 10,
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
