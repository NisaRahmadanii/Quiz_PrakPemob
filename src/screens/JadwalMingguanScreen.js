import React from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { weeklySchedule } from '../data/scheduleData';

const DAY_ICON = {
  Senin: 'sunny-outline',
  Selasa: 'partly-sunny-outline',
  Rabu: 'rainy-outline',
  Kamis: 'cloud-outline',
  Jumat: 'moon-outline',
};

export default function JadwalMingguanScreen() {
  const totalKelas = weeklySchedule.reduce((acc, s) => acc + s.data.length, 0);

  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={[styles.iconCircle, { backgroundColor: item.warna + '1A' }]}>
        <Ionicons name="book-outline" size={18} color={item.warna} />
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.matkulText} numberOfLines={1}>
          {item.matkul}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={13} color="#B2B2B2" />
          <Text style={styles.metaText}>{item.ruang}</Text>
        </View>
      </View>
      <View style={[styles.timePill, { backgroundColor: item.warna }]}>
        <Text style={styles.timePillText}>{item.jamMulai}</Text>
        <Text style={styles.timePillDash}>–</Text>
        <Text style={styles.timePillText}>{item.jamSelesai}</Text>
      </View>
    </View>
  );

  const renderSectionHeader = ({ section: { title, data } }) => (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionHeaderLeft}>
        <Ionicons
          name={DAY_ICON[title] || 'calendar-outline'}
          size={16}
          color="#fff"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.sectionHeaderText}>{title}</Text>
      </View>
      <View style={styles.sectionCountPill}>
        <Text style={styles.sectionCount}>{data.length} kelas</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#E84393" />

      <LinearGradient
        colors={['#F06292', '#E84393', '#C2185B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.decorCircleLarge} />
        <View style={styles.headerTopRow}>
          <View style={styles.headerIconWrap}>
            <Ionicons name="calendar" size={22} color="#fff" />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.headerTitle}>Jadwal Mingguan</Text>
            <Text style={styles.headerSubtitle}>
              {totalKelas} Kelas · {weeklySchedule.length} Hari Aktif
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* ====== Rendering menggunakan SectionList ====== */}
      <SectionList
        sections={weeklySchedule}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5F8' },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 22,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
  },
  decorCircleLarge: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -50,
    right: -30,
  },
  headerTopRow: { flexDirection: 'row', alignItems: 'center' },
  headerIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#fff' },
  headerSubtitle: { fontSize: 12.5, color: '#FFE3EE', marginTop: 3 },
  listContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 100 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#AD1457',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 10,
  },
  sectionHeaderLeft: { flexDirection: 'row', alignItems: 'center' },
  sectionHeaderText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  sectionCountPill: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
  },
  sectionCount: { fontSize: 11, color: '#fff', fontWeight: '600' },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#E84393',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 1,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemContent: { flex: 1 },
  matkulText: { fontSize: 14, fontWeight: '700', color: '#2D3436' },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  metaText: { fontSize: 12, color: '#8B8B8B', marginLeft: 4 },
  timePill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: 'center',
    marginLeft: 8,
  },
  timePillText: { fontSize: 10.5, fontWeight: '700', color: '#fff' },
  timePillDash: { fontSize: 9, color: '#fff', opacity: 0.7 },
});
