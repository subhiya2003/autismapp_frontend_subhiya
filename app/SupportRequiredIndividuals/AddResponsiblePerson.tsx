// app/SupportRequiredIndividuals/AddResponsiblePerson.tsx

import React, { useState, useRef } from 'react';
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

// ikonlarım
const editIcon = require('../../assets/icons/edit.png');
const deleteIcon = require('../../assets/icons/delete.png');
const chevronUpIcon = require('../../assets/icons/Chevron_up.png');
const chevronDownIcon = require('../../assets/icons/Chevron_down.png');

type ResponsiblePerson = {
  id: number;
  email: string;
  status: 'idle' | 'codeSent';
};

// email'i düzenlemek için (trim + lowercase)
const normalizeEmail = (e: string) => e.trim().toLowerCase();

// basit email format kontrolü
const isValidEmailFormat = (email: string) => {
  const trimmed = email.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(trimmed);
};

export default function AddResponsiblePerson() {
  const router = useRouter();

  // yeni eklenecek email
  const [newEmail, setNewEmail] = useState('');

  // sorumlu kişi listesi
  const [persons, setPersons] = useState<ResponsiblePerson[]>([]);

  // edit mod state'leri
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingEmail, setEditingEmail] = useState('');

  // iç scroll için ref
  const listRef = useRef<ScrollView | null>(null);

  // "Email Ekle" butonu
  const handleAddEmail = () => {
    const trimmed = newEmail.trim();

    // boş mu?
    if (!trimmed) {
      Alert.alert('Hata', 'Lütfen geçerli bir email adresi girin.');
      return;
    }

    // format hatalıysa
    if (!isValidEmailFormat(trimmed)) {
      Alert.alert(
        'Hata',
        'Lütfen doğru formatta bir email adresi girin. (örn: ornek@mail.com)'
      );
      return;
    }

    // önceki email için kod bekleniyorsa yeni ekleme
    const hasPending = persons.some(p => p.status === 'idle');
    if (hasPending) {
      Alert.alert(
        'Uyarı',
        'Yeni sorumlu eklemeden önce mevcut sorumlu kişiye doğrulama kodu göndermeniz gerekir.'
      );
      return;
    }

    // aynı email zaten var mı?
    const exists = persons.some(
      p => normalizeEmail(p.email) === normalizeEmail(trimmed)
    );
    if (exists) {
      Alert.alert(
        'Hata',
        'Bu email adresi zaten listede mevcut. Lütfen farklı bir email girin.'
      );
      return;
    }

    // yeni kişiyi listeye ekliyorum
    setPersons(prev => [
      { id: Date.now(), email: trimmed, status: 'idle' },
      ...prev,
    ]);
    setNewEmail('');

    // ekledikten sonra listeyi üste kaydır
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ y: 0, animated: true });
    });
  };

  // kişiyi silme
  const handleDelete = (id: number) => {
    Alert.alert('Sil', 'Bu sorumlu kişiyi silmek istediğinize emin misiniz?', [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: () => {
          setPersons(prev => prev.filter(p => p.id !== id));
          if (editingId === id) {
            setEditingId(null);
            setEditingEmail('');
          }
        },
      },
    ]);
  };

  // kalem ikonuna tıklayınca edit / kaydet
  const handleEditToggle = (person: ResponsiblePerson) => {
    // şu an edit modundaysa -> kaydet
    if (editingId === person.id) {
      const trimmed = editingEmail.trim();

      if (!trimmed) {
        Alert.alert('Hata', 'Email boş olamaz.');
        return;
      }

      if (!isValidEmailFormat(trimmed)) {
        Alert.alert(
          'Hata',
          'Lütfen doğru formatta bir email adresi girin. (örn: ornek@mail.com)'
        );
        return;
      }

      // diğer kayıtlarla çakışıyor mu (kendisi hariç)
      const exists = persons
        .filter(p => p.id !== person.id)
        .some(
          p => normalizeEmail(p.email) === normalizeEmail(trimmed)
        );

      if (exists) {
        Alert.alert(
          'Hata',
          'Bu email adresi zaten listede mevcut. Lütfen farklı bir email girin.'
        );
        return;
      }

      // email'i güncelle
      setPersons(prev =>
        prev.map(p =>
          p.id === person.id ? { ...p, email: trimmed } : p
        )
      );
      setEditingId(null);
      setEditingEmail('');
    } else {
      // edit moduna geç
      setEditingId(person.id);
      setEditingEmail(person.email);
    }
  };

  // "Kodu Gönder" butonu
  const handleSendCode = (id: number) => {
    // şimdilik sadece frontend tarafı
    setPersons(prev =>
      prev.map(p =>
        p.id === id ? { ...p, status: 'codeSent' } : p
      )
    );

    Alert.alert('Bilgi', 'Doğrulama kodu email adresine gönderildi.');
  };

  // geri dön
  const handleBack = () => {
    router.back();
  };

  // ok ikonları ile scroll
  const scrollToTop = () => {
    listRef.current?.scrollTo({ y: 0, animated: true });
  };

  const scrollToBottom = () => {
    listRef.current?.scrollToEnd({ animated: true });
  };

  // 3+ kişi varsa okları göster
  const showArrows = persons.length > 2;

  return (
    <View style={styles.container}>
      {/* üst çeyrek daire */}
      <View style={styles.topCircleWrapper}>
        <TopQuarterCircle />
      </View>
      {/* alt çeyrek daire */}
      <View style={styles.bottomCircleWrapper}>
        <BottomQuarterCircle />
      </View>

      <View style={styles.contentWrapper}>
        {/* logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/logoplanbuddy.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* başlık */}
        <Text style={styles.title}>Sorumlu Kişi Ekle</Text>

        {/* yeni email inputu */}
        <View style={styles.newEmailWrapper}>
          <TextInput
            style={styles.newEmailInput}
            placeholder="Yeni Sorumlu Email"
            placeholderTextColor="#C4C4C4"
            value={newEmail}
            onChangeText={setNewEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Email Ekle butonu */}
        <TouchableOpacity style={styles.addButton} onPress={handleAddEmail}>
          <Text style={styles.addButtonText}>Email Ekle</Text>
        </TouchableOpacity>

        {/* sorumlu kişi listesi */}
        <View style={styles.listArea}>
          {persons.length === 0 ? (
            <Text style={styles.emptyText}>
              Henüz sorumlu kişi eklenmedi. Lütfen yeni bir email ekleyin.
            </Text>
          ) : (
            <>
              <ScrollView
                ref={listRef}
                style={styles.listScroll}
                contentContainerStyle={styles.listScrollContent}
                showsVerticalScrollIndicator={false}
              >
                {persons.map(person => {
                  const isEditing = editingId === person.id;
                  const isCodeSent = person.status === 'codeSent';

                  return (
                    <View key={person.id} style={styles.personCard}>
                      {/* email + ikonlar */}
                      <View style={styles.personRow}>
                        <View style={{ flex: 1 }}>
                          {isEditing ? (
                            <TextInput
                              style={styles.personEmailInput}
                              value={editingEmail}
                              onChangeText={setEditingEmail}
                              autoCapitalize="none"
                              keyboardType="email-address"
                            />
                          ) : (
                            <Text style={styles.personEmailText}>
                              {person.email}
                            </Text>
                          )}
                        </View>

                        <TouchableOpacity
                          style={styles.iconButton}
                          onPress={() => handleEditToggle(person)}
                        >
                          <Image source={editIcon} style={styles.iconImage} />
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={styles.iconButton}
                          onPress={() => handleDelete(person.id)}
                        >
                          <Image source={deleteIcon} style={styles.iconImage} />
                        </TouchableOpacity>
                      </View>

                      {/* kod gönder butonu */}
                      <TouchableOpacity
                        style={[
                          styles.codeButton,
                          isCodeSent && styles.codeButtonSent,
                        ]}
                        onPress={() => handleSendCode(person.id)}
                      >
                        <Text
                          style={[
                            styles.codeButtonText,
                            isCodeSent && styles.codeButtonTextSent,
                          ]}
                        >
                          {isCodeSent ? 'Kod gönderildi' : 'Kodu Gönder'}
                        </Text>
                      </TouchableOpacity>

                      {/* bilgi metni (kod gönderildiyse) */}
                      {isCodeSent && (
                        <Text style={styles.infoText}>
                          Doğrulama kodu sorumlu kişinin email adresine
                          gönderildi. Sorumlu kişinin mailindeki bağlantı ile
                          doğrulama yapılmasını bekleyin.
                        </Text>
                      )}
                    </View>
                  );
                })}
              </ScrollView>

              {/* yukarı / aşağı okları */}
              {showArrows && (
                <View style={styles.arrowsStack}>
                  <TouchableOpacity onPress={scrollToTop}>
                    <Image source={chevronUpIcon} style={styles.arrowIcon} />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={scrollToBottom}>
                    <Image source={chevronDownIcon} style={styles.arrowIcon} />
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}
        </View>

        {/* Geri dön linki */}
        <TouchableOpacity style={styles.backTextButton} onPress={handleBack}>
          <Text style={styles.backText}>Geri dön</Text>
        </TouchableOpacity>
      </View>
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

  contentWrapper: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: height * 0.17,
    paddingBottom: 40,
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
    marginBottom: 20,
  },

  newEmailWrapper: {
    width: '100%',
    height: 48,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  newEmailInput: {
    fontSize: 16,
    color: '#333',
  },
  addButton: {
    width: '100%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#AAB4D4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  listArea: {
    marginTop: 20,
    marginBottom: 10,
    maxHeight: height * 0.38,
  },
  listScroll: {
    maxHeight: height * 0.34,
  },
  listScrollContent: {
    paddingBottom: 10,
  },

  personCard: {
    width: '100%',
    borderRadius: 10,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  personEmailText: {
    fontSize: 14,
    color: '#333',
  },
  personEmailInput: {
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  iconButton: {
    marginLeft: 8,
  },
  iconImage: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },

  codeButton: {
    marginTop: 4,
    borderRadius: 8,
    height: 32,
    backgroundColor: '#AAB4D4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  codeButtonSent: {
    backgroundColor: '#1BA977',
  },
  codeButtonText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  codeButtonTextSent: {
    color: '#FFFFFF',
  },
  infoText: {
    marginTop: 6,
    fontSize: 11,
    color: '#555',
  },

  emptyText: {
    fontSize: 12,
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
  },

  arrowsStack: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  arrowIcon: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginVertical: 2,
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
