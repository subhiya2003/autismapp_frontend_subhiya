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

// Arkaplandaki çeyrek daireler
import TopQuarterCircle from '../../components/TopQuarterCircle';
import BottomQuarterCircle from '../../components/BottomQuarterCircle';

// Ekran yüksekliği (dairelerin altında içerik başlatmak için)
const { height } = Dimensions.get('window');

export default function SupportRequiredRegister() {
  const router = useRouter();

  // Form alanları için stateler
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  // Şifre gözükme/gizlenme durumu
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  // Kayıt ol butonuna basıldığında çalışan fonksiyon
  const handleRegister = () => {
    // Boş alan kontrolü
    if (!fullName.trim() || !username.trim() || !password || !passwordConfirm) {
      Alert.alert('Eksik Bilgi', 'Lütfen tüm alanları doldurunuz.');
      return;
    }

    // Şifre eşleşme kontrolü
    if (password !== passwordConfirm) {
      Alert.alert('Şifre Hatası', 'Şifre ve şifre onayı aynı olmalıdır.');
      return;
    }

    // Şifre kuralları
    const isValidLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumberOrSymbol = /[0-9!@#$%^&*(),.?":{}|<>]/.test(password);

    if (!isValidLength || !hasUppercase || !hasLowercase || !hasNumberOrSymbol) {
      Alert.alert(
        'Şifre Kuralları',
        'Şifreniz aşağıdaki kurallara uygun olmalıdır:\n\n' +
          '- En az 8 karakter olmalıdır.\n' +
          '- En az bir büyük harf içermelidir.\n' +
          '- En az bir küçük harf içermelidir.\n' +
          '- En az bir rakam veya özel karakter içermelidir.'
      );
      return;
    }

    // Başarılı kayıt → giriş sayfasına geç
    console.log('REGISTER:', { fullName, username, password, passwordConfirm });
    router.push('/SupportRequiredIndividuals/Login');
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

      {/* Ana içerik alanı */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/logoplanbuddy.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Başlık */}
        <Text style={styles.title}>Bağlı Kişi İçin Kayıt Oluştur</Text>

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

        {/* Kullanıcı Adı alanı */}
        <View style={styles.fieldContainer}>
          <TextInput
            style={styles.input}
            placeholder="Kullanıcı Adı"
            placeholderTextColor="#C4C4C4"
            value={username}
            onChangeText={setUsername}
          />
        </View>

        {/* Şifre belirleme alanı */}
        <View style={styles.passwordWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Şifre Belirle"
            placeholderTextColor="#C4C4C4"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />

          {/* Şifre göster/gizle butonu */}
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
            />
          </TouchableOpacity>
        </View>

        {/* Şifre onay alanı */}
        <View style={styles.passwordWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Şifre Onayla"
            placeholderTextColor="#C4C4C4"
            value={passwordConfirm}
            onChangeText={setPasswordConfirm}
            secureTextEntry={!showPasswordConfirm}
          />

          {/* Şifre onayı göster/gizle */}
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPasswordConfirm(prev => !prev)}
          >
            <Image
              source={
                showPasswordConfirm
                  ? require('../../assets/icons/eye-off.png')
                  : require('../../assets/icons/eye.png')
              }
              style={styles.eyeIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Kayıt Ol butonu */}
        <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
          <Text style={styles.registerButtonText}>Kayıt Ol</Text>
        </TouchableOpacity>

        {/* Geri dön linki */}
        <TouchableOpacity
          style={styles.backTextButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>Geri dön</Text>
        </TouchableOpacity>

        {/* Alt boşluk (tasarım için) */}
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

  /** Arkaplandaki çeyrek dairelerin konumlandırılması */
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

  /** Scroll içerik alanı */
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingTop: height * 0.17,
    paddingBottom: 20,
    zIndex: 1,
  },

  /** Logo */
  logoContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logo: {
    width: 210,
    height: 65,
  },

  /** Başlık yazısı */
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3C7E',
    marginBottom: 25,
    textAlign: 'center',
  },

  /** Form alanı */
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

  /** Şifre alanı + göz ikonu */
  passwordWrapper: {
    position: 'relative',
    marginBottom: 15,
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

  /** Kayıt butonu */
  registerButton: {
    marginTop: 25,
    width: '100%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#AAB4D4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  /** Geri dön yazısı */
  backTextButton: {
    marginTop: 18,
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
