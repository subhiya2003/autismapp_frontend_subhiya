import React, { useEffect, useState } from 'react';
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

export default function VerifyCode() {
  const router = useRouter();

  // 4 haneli kod için dizi
  const [code, setCode] = useState<string[]>(['', '', '', '']);

  // 2 dakika = 120 saniye
  const [secondsLeft, setSecondsLeft] = useState(120);

  // süre sayacı
  useEffect(() => {
    if (secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft]);

  // saniyeyi 2:00 dk formatına çevirmek için
  const formatTime = () => {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')} dk`;
  };

  // "Kodu Doğrula" butonuna basılınca
  const handleVerify = () => {
    const fullCode = code.join('');

    if (fullCode.length !== 4) {
      Alert.alert('Hata', 'Lütfen 4 haneli kodu girin.');
      return;
    }

    console.log('Girilen kod:', fullCode);

    // TODO: burada Django backend'e isteği atıp kodun gerçekten doğru olup olmadığını kontrol edeceğiz
    // eğer backend "kod doğru" derse yeni şifre ekranına geçiyoruz:

    router.push('/SupportRequiredIndividuals/CreateNewPassword');
  };

  // "Kodu Yeniden Gönder" butonu
  const handleResend = () => {
    console.log('Kodu yeniden gönder');

    // TODO: burada backend'e "kodu tekrar gönder" isteği atılacak
    // şimdilik sadece sayacı sıfırlıyoruz
    setSecondsLeft(120);
    Alert.alert('Gönderildi', 'Doğrulama kodu tekrar gönderildi.');
  };

  // Her bir kutudaki değeri güncellemek için
  const handleChangeDigit = (index: number, value: string) => {
    // birden fazla karakter yazılmasın
    if (value.length > 1) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
  };

  return (
    <View style={styles.container}>
      {/* üstteki çeyrek daire */}
      <View style={styles.topCircleWrapper}>
        <TopQuarterCircle />
      </View>

      {/* alttaki çeyrek daire */}
      <View style={styles.bottomCircleWrapper}>
        <BottomQuarterCircle />
      </View>

      {/* ana içerik */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/logoplanbuddy.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* başlık */}
        <Text style={styles.title}>Kod Doğrulama</Text>

        {/* açıklama metni */}
        <Text style={styles.subtitle}>
          Email adresinize gönderilen tek{'\n'}
          kullanımlık doğrulama kodunu girin.
        </Text>

        {/* kod kutuları + sayaç */}
        <View style={styles.codeRowWrapper}>
          <View style={styles.codeRow}>
            {[0, 1, 2, 3].map(i => (
              <TextInput
                key={i}
                style={styles.codeBox}
                maxLength={1}
                keyboardType="number-pad"
                value={code[i]}
                onChangeText={text => handleChangeDigit(i, text)}
              />
            ))}
          </View>

          {/* sağ tarafta süre */}
          <Text style={styles.timerText}>{formatTime()}</Text>
        </View>

        {/* açık gri buton: kodu doğrula */}
        <TouchableOpacity style={styles.lightButton} onPress={handleVerify}>
          <Text style={styles.lightButtonText}>Kodu Doğrula</Text>
        </TouchableOpacity>

        {/* koyu mavi buton: kodu yeniden gönder */}
        <TouchableOpacity style={styles.darkButton} onPress={handleResend}>
          <Text style={styles.darkButtonText}>Kodu Yeniden Gönder</Text>
        </TouchableOpacity>

        {/* geri dön linki */}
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
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 20,
  },

  codeRowWrapper: {
    marginBottom: 25,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  codeBox: {
    width: 55,
    height: 55,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3C7E',
  },
  timerText: {
    alignSelf: 'flex-end',
    fontSize: 12,
    color: '#555',
  },

  lightButton: {
    width: '100%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#AAB4D4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  lightButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  darkButton: {
    width: '100%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#2F3C7E',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  darkButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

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
