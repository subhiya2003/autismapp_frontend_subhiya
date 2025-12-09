import React, { useState, useEffect } from 'react';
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

// ikon dosyaları
const eyeIcon = require('../../assets/icons/eye.png');
const eyeOffIcon = require('../../assets/icons/eye-off.png');
const alertIcon = require('../../assets/icons/Alert_circle.png');
const checkCircleIcon = require('../../assets/icons/Check_circle.png');
const xCircleIcon = require('../../assets/icons/X_circle.png');

type PasswordRulesState = {
  length: boolean;
  upper: boolean;
  lower: boolean;
  special: boolean;
};

// Şifre kurallarını kontrol eden yardımcı fonksiyon
const checkPasswordRules = (pwd: string): PasswordRulesState => ({
  length: pwd.length >= 8,
  upper: /[A-ZĞÜŞİÖÇ]/.test(pwd),
  lower: /[a-zğıüşöç]/.test(pwd),
  special: /[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pwd),
});

// Tüm kuralları tek seferde geçiyor mu diye bakan fonksiyon
const isValidPassword = (pwd: string) => {
  const r = checkPasswordRules(pwd);
  return r.length && r.upper && r.lower && r.special;
};

export default function CreateNewPassword() {
  const router = useRouter();

  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordAgain, setShowPasswordAgain] = useState(false);

  const [rulesOk, setRulesOk] = useState<PasswordRulesState>({
    length: false,
    upper: false,
    lower: false,
    special: false,
  });

  const [submitted, setSubmitted] = useState(false);

  // Kullanıcı şifreyi her değiştirdiğinde kuralları yeniden kontrol ediyorum
  useEffect(() => {
    setRulesOk(checkPasswordRules(password));
  }, [password]);

  const allRulesOk =
    rulesOk.length && rulesOk.upper && rulesOk.lower && rulesOk.special;

  const passwordsMatch = password !== '' && password === passwordAgain;

  // Form başarıyla gönderildi mi ve tüm kurallar geçti mi
  const successState = submitted && allRulesOk && passwordsMatch;

  // Submit sonrası hala hata var mı (kural veya eşleşme hatası vs.)
  const hasErrorAfterSubmit =
    submitted && (!allRulesOk || !passwordsMatch || password === '');

  // Onayla butonuna basıldığında yapılacaklar
  const handleConfirm = () => {
    setSubmitted(true);

    if (!password || !passwordAgain) {
      Alert.alert('Hata', 'Lütfen her iki şifre alanını da doldurun.');
      return;
    }

    if (!allRulesOk) {
      Alert.alert(
        'Hata',
        'Şifre, ekrandaki kurallara uygun olmalı (en az 8 karakter, büyük/küçük harf ve rakam/özel karakter).'
      );
      return;
    }

    if (!passwordsMatch) {
      Alert.alert('Hata', 'Şifreler birbiriyle uyuşmuyor.');
      return;
    }

    // Burada backend ile gerçek şifre güncelleme işlemi yapılacak

    // Şifre geçerliyse ve kurallar sağlanıyorsa → başarı ekranına yönlendiriyorum
    router.push('/SupportRequiredIndividuals/PasswordUpdated');
  };

  const renderRule = (ok: boolean, text: string) => {
    const neutral = !submitted && password.length === 0;

    if (neutral) {
      return (
        <View style={styles.ruleRow}>
          <Text style={styles.ruleTextNeutral}>{text}</Text>
        </View>
      );
    }

    const shouldColor = submitted || password.length > 0;

    let textColor = '#777';
    let iconSource = alertIcon;

    if (shouldColor) {
      if (ok) {
        textColor = '#1BA977'; // kural geçtiyse yeşil
        iconSource = checkCircleIcon;
      } else {
        textColor = '#E53935'; // kural sağlanmadıysa kırmızı
        iconSource = xCircleIcon;
      }
    }

    return (
      <View style={styles.ruleRow}>
        <Image source={iconSource} style={styles.ruleIconImage} />
        <Text style={[styles.ruleText, { color: textColor }]}>{text}</Text>
      </View>
    );
  };

  // Input etrafındaki kırmızı çerçeve stilini kontrol ediyorum
  const inputErrorStyle =
    hasErrorAfterSubmit && !successState ? styles.inputWrapperError : null;

  // Input içinde küçük uyarı ikonu gösterilecek mi
  const showInputErrorIcon = hasErrorAfterSubmit && !successState;

  // Butonun aktif olup olmamasını belirleyen koşul
  const canPressButton = isValidPassword(password) && passwordsMatch;

  return (
    <View style={styles.container}>
      <View style={styles.topCircleWrapper}>
        <TopQuarterCircle />
      </View>
      <View style={styles.bottomCircleWrapper}>
        <BottomQuarterCircle />
      </View>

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

        <Text style={styles.title}>Yeni Şifre Oluştur</Text>

        <View style={styles.rulesContainer}>
          {renderRule(
            rulesOk.length,
            'Şifreniz en az 8 karakter olmalıdır.'
          )}
          {renderRule(
            rulesOk.upper,
            'En az bir büyük harf içermelidir.'
          )}
          {renderRule(
            rulesOk.lower,
            'En az bir küçük harf içermelidir.'
          )}
          {renderRule(
            rulesOk.special,
            'En az bir rakam veya özel karakter içermelidir.'
          )}
        </View>

        {/* Yeni Şifre inputu */}
        <View style={[styles.inputWrapper, inputErrorStyle]}>
          <TextInput
            style={styles.input}
            placeholder="Yeni Şifre"
            placeholderTextColor="#C4C4C4"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            editable={!successState}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(prev => !prev)}
            disabled={successState}
          >
            <Image
              source={showPassword ? eyeOffIcon : eyeIcon}
              style={styles.eyeIcon}
            />
          </TouchableOpacity>

          {showInputErrorIcon && (
            <Image source={alertIcon} style={styles.inputErrorIcon} />
          )}
        </View>

        {/* Şifreyi Onayla inputu */}
        <View style={[styles.inputWrapper, inputErrorStyle]}>
          <TextInput
            style={styles.input}
            placeholder="Şifreyi Onayla"
            placeholderTextColor="#C4C4C4"
            secureTextEntry={!showPasswordAgain}
            value={passwordAgain}
            onChangeText={setPasswordAgain}
            editable={!successState}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPasswordAgain(prev => !prev)}
            disabled={successState}
          >
            <Image
              source={showPasswordAgain ? eyeOffIcon : eyeIcon}
              style={styles.eyeIcon}
            />
          </TouchableOpacity>

          {showInputErrorIcon && (
            <Image source={alertIcon} style={styles.inputErrorIcon} />
          )}
        </View>

        {/* Onayla butonu */}
        <TouchableOpacity
          style={[
            styles.primaryButton,
            !canPressButton && styles.primaryButtonDisabled,
          ]}
          onPress={handleConfirm}
          disabled={!canPressButton}
        >
          <Text style={styles.primaryButtonText}>Onayla</Text>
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
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingTop: height * 0.17,
    paddingBottom: 20,
    zIndex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 210,
    height: 65,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3C7E',
    textAlign: 'center',
    marginBottom: 16,
  },

  // Şifre kuralları alanı
  rulesContainer: {
    marginBottom: 25,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  ruleIconImage: {
    width: 16,
    height: 16,
    marginRight: 6,
    resizeMode: 'contain',
  },
  ruleText: {
    fontSize: 13,
    color: '#777',
    flexShrink: 1,
    lineHeight: 18,
  },
  ruleTextNeutral: {
    fontSize: 13,
    color: '#777',
    flexShrink: 1,
    lineHeight: 18,
  },

  // Şifre input alanları
  inputWrapper: {
    width: '100%',
    height: 48,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 15,
    borderWidth: 0,
    borderColor: 'transparent',
  },
  inputWrapperError: {
    borderWidth: 1,
    borderColor: '#E53935',
    backgroundColor: '#FFF5F5',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  eyeButton: {
    marginLeft: 8,
  },
  eyeIcon: {
    width: 22,
    height: 22,
    tintColor: '#2F3C7E',
  },
  inputErrorIcon: {
    width: 18,
    height: 18,
    marginLeft: 6,
    resizeMode: 'contain',
  },

  primaryButton: {
    marginTop: 10,
    width: '100%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#AAB4D4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    backgroundColor: '#D3D8EA',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  backTextButton: {
    marginTop: 16,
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
