import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { courses } from '../data/scheduleData';

export default function RingkasanMatkulScreen() {
  const totalSKS = courses.reduce((acc, item) => acc + item.sks, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#E84393" />

      {/* Header dengan gradient + dekorasi lingkaran */}
      <LinearGradient
        colors={['#F06292', '#E84393', '#C2185B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.decorCircleLarge} />
        <View style={styles.decorCircleSmall} />

        <View style={styles.headerTopRow}>
          <View>
            <Text style={styles.greeting}>Selamat Datang 👋</Text>
            <Text style={styles.headerTitle}>Ringkasan Matkul</Text>
          </View>
          <View style={styles.headerIconWrap}>
            <Ionicons name="school" size={26} color="#fff" />
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statChip}>
            <Ionicons name="book-outline" size={15} color="#E84393" />
            <Text style={styles.statChipText}>{courses.length} Mata Kuliah</Text>
          </View>
          <View style={styles.statChip}>
            <Ionicons name="ribbon-outline" size={15} color="#E84393" />
            <Text style={styles.statChipText}>{totalSKS} SKS</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

        {/* ====== Rendering menggunakan .map() ====== */}
        {courses.map((item, index) => (
          <View
            key={item.id}
            style={[
              styles.card,
              { marginTop: index === 0 ? 0 : 12 },
            ]}
          >
            <LinearGradient
              colors={[item.warna, item.warna + 'CC']}
              style={styles.iconAvatar}
            >
              <Ionicons name={item.icon} size={22} color="#fff" />
            </LinearGradient>

            <View style={styles.cardContent}>
              <View style={styles.cardTopRow}>
                <Text style={styles.matkulName} numberOfLines={1}>
                  {item.nama}
                </Text>
                <View style={[styles.sksPill, { backgroundColor: item.warna + '1F' }]}>
                  <Text style={[styles.sksText, { color: item.warna }]}>{item.sks} SKS</Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <View style={[styles.kodeBadge, { borderColor: item.warna + '55' }]}>
                  <Text style={[styles.kodeText, { color: item.warna }]}>{item.kode}</Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="person-circle-outline" size={15} color="#A0A0A0" />
                <Text style={styles.infoText}>{item.dosen}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5F8' },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 26,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
  },
  decorCircleLarge: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -60,
    right: -40,
  },
  decorCircleSmall: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.10)',
    bottom: -30,
    left: -20,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: { fontSize: 13, color: '#FFE3EE', fontWeight: '500', marginBottom: 2 },
  headerTitle: { fontSize: 25, fontWeight: '800', color: '#fff' },
  headerIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: { flexDirection: 'row', marginTop: 20, gap: 10 },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  statChipText: { fontSize: 12.5, fontWeight: '700', color: '#2D3436', marginLeft: 6 },
  scrollContent: { padding: 16, paddingBottom: 100, paddingTop: 20 },
  sectionLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#AD1457',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 14,
    alignItems: 'flex-start',
    shadowColor: '#E84393',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  iconAvatar: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardContent: { flex: 1 },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  matkulName: { fontSize: 16, fontWeight: '700', color: '#2D3436', flex: 1, marginRight: 8 },
  sksPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  sksText: { fontSize: 12, fontWeight: '700' },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  infoText: { fontSize: 13, color: '#8B8B8B', marginLeft: 5 },
  kodeBadge: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  kodeText: { fontSize: 11.5, fontWeight: '700' },
});
