import BottomQuarterCircle from '@/components/BottomQuarterCircle';
import TopQuarterCircle from '@/components/TopQuarterCircle';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

dayjs.extend(relativeTime);
dayjs.locale('tr');

export default function Profile() {
  const [tab, setTab] = useState<'personal' | 'stats' | 'settings'>('personal');

  const avatar = require('../assets/images/icon.png');

  return (
    <SafeAreaView style={styles.safe}>
      <TopQuarterCircle style={styles.topLeftCircle} />
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={[styles.content, { flexGrow: 1, justifyContent: 'flex-start' }]}
          showsVerticalScrollIndicator={false}
        >
          {/* avatar + name */}
          <View style={styles.avatarWrap}>
            <Image source={avatar} style={styles.avatar} />
          </View>
          <Text style={styles.nameUnderAvatar}>Ahmet Yılmaz</Text>

          {/* buttons */}
          <View style={styles.buttons}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.button, tab === 'personal' && styles.buttonActive]}
              onPress={() => setTab('personal')}
            >
              <Text style={[styles.buttonText, tab === 'personal' && styles.buttonTextActive]}>Kişisel Bilgiler</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.button, tab === 'stats' && styles.buttonActive]}
              onPress={() => setTab('stats')}
            >
              <Text style={[styles.buttonText, tab === 'stats' && styles.buttonTextActive]}>Görev İstatistikleri</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.button, tab === 'settings' && styles.buttonActive]}
              onPress={() => setTab('settings')}
            >
              <Text style={[styles.buttonText, tab === 'settings' && styles.buttonTextActive]}>Ayarlar</Text>
            </TouchableOpacity>
          </View>

          {/* tab content */}
          <View style={styles.tabContent}>
            {tab === 'personal' && (
              <View style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Ad Soyad</Text>
                  <Text style={styles.infoValue}>Ahmet Yılmaz</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>E-posta</Text>
                  <Text style={styles.infoValue}>ahmet@example.com</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Üye Süresi</Text>
                  <Text style={styles.infoValue}>{dayjs().subtract(100, 'day').fromNow()}</Text>
                </View>
              </View>
            )}

            {tab === 'stats' && (
              <View style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Tamamlanan Görev (Bugün)</Text>
                  <Text style={styles.infoValue}>2</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Toplam Tamamlanan</Text>
                  <Text style={styles.infoValue}>124</Text>
                </View>
              </View>
            )}

            {tab === 'settings' && (
              <View style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Tema</Text>
                  <Text style={styles.infoValue}>Aydınlık / Koyu</Text>
                </View>
              </View>
            )}
          </View>
        </ScrollView>

        <BottomQuarterCircle style={styles.bottomRightCircle} />
      </View>
    </SafeAreaView>
  );
}

const PRIMARY = '#2F3C7E';
const ACCENT = '#BFC3DB';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, position: 'relative' },

  topLeftCircle: {
    position: 'absolute',
    left: -40,
    top: 0,
    opacity: 0.95,
  },
  bottomRightCircle: {
    position: 'absolute',
    right: -40,
    bottom: 0,
  },

  content: {
    paddingTop: 24,
    paddingHorizontal: 32,
    alignItems: 'center',
  },

  avatarWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 10,
    marginTop: 8,
  },
  avatar: { width: 104, height: 104, borderRadius: 52 },

  nameUnderAvatar: {
    marginTop: 8,
    marginBottom: 18,
    fontSize: 18,
    fontWeight: '800',
    color: PRIMARY,
    textAlign: 'center',
  },

  buttons: { width: '100%', marginTop: 8 },
  button: {
    backgroundColor: ACCENT,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonActive: { backgroundColor: PRIMARY },
  buttonText: { color: '#2F3C7E', fontWeight: '700', fontSize: 15 },
  buttonTextActive: { color: '#fff' },

  tabContent: {
    marginTop: 22,
    width: '100%',
    paddingHorizontal: 6,
  },

  infoCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#EDF0F7',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  infoLabel: { color: '#6B6B6B', fontWeight: '700' },
  infoValue: { color: '#222', fontWeight: '600', maxWidth: '60%', textAlign: 'right' },

  divider: { height: 1, backgroundColor: '#F0F2F8', marginVertical: 2 },
});