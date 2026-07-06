import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { meetings, courses } from '../data/scheduleData';

// Ganti ke [] untuk melihat tampilan ListEmptyComponent
const DATA_PERTEMUAN = meetings;

const getCourseColor = (namaMatkul) => {
  const found = courses.find((c) => c.nama === namaMatkul);
  return found ? found.warna : '#E84393';
};

export default function DaftarPertemuanScreen() {
  const renderItem = ({ item, index }) => {
    const warna = getCourseColor(item.matkul);
    const isLast = index === DATA_PERTEMUAN.length - 1;

    return (
      <View style={styles.timelineRow}>
        {/* Garis & titik timeline */}
        <View style={styles.timelineTrack}>
          <View style={[styles.timelineDot, { backgroundColor: warna }]}>
            <Text style={styles.timelineDotText}>{item.pertemuanKe}</Text>
          </View>
          {!isLast && <View style={styles.timelineLine} />}
        </View>

        <View style={styles.itemCard}>
          <View style={styles.itemTopRow}>
            <Text style={styles.matkulText} numberOfLines={1}>
              {item.matkul}
            </Text>
            <View style={[styles.pertemuanPill, { backgroundColor: warna + '1F' }]}>
              <Text style={[styles.pertemuanPillText, { color: warna }]}>
                Ke-{item.pertemuanKe}
              </Text>
            </View>
          </View>
          <Text style={styles.topikText}>{item.topik}</Text>
          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={13} color="#B2B2B2" />
            <Text style={styles.dateText}>{item.tanggal}</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderSeparator = () => <View style={{ height: 4 }} />;

  const renderHeader = () => (
    <LinearGradient
      colors={['#F06292', '#E84393', '#C2185B']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.listHeader}
    >
      <View style={styles.decorCircleSmall} />
      <View style={styles.listHeaderTopRow}>
        <View style={styles.listHeaderIconWrap}>
          <Ionicons name="albums-outline" size={22} color="#fff" />
        </View>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.listHeaderTitle}>Daftar Pertemuan</Text>
          <Text style={styles.listHeaderSubtitle}>
            Total {DATA_PERTEMUAN.length} Pertemuan · Semester Ganjil
          </Text>
        </View>
      </View>
    </LinearGradient>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconWrap}>
        <Ionicons name="calendar-clear-outline" size={44} color="#E84393" />
      </View>
      <Text style={styles.emptyTitle}>Belum Ada Pertemuan</Text>
      <Text style={styles.emptySubtitle}>
        Data pertemuan untuk semester ini belum tersedia.
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#E84393" />

      {/* ====== Rendering menggunakan FlatList ====== */}
      <FlatList
        data={DATA_PERTEMUAN}
        keyExtractor={(item) => item.id} // key unik per item pertemuan
        renderItem={renderItem}
        ItemSeparatorComponent={renderSeparator}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={
          DATA_PERTEMUAN.length === 0 ? styles.emptyListContent : styles.listContent
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5F8' },
  listContent: { paddingBottom: 100 },
  emptyListContent: { flexGrow: 1 },
  listHeader: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    marginBottom: 18,
  },
  decorCircleSmall: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -40,
    right: -30,
  },
  listHeaderTopRow: { flexDirection: 'row', alignItems: 'center' },
  listHeaderIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listHeaderTitle: { fontSize: 20, fontWeight: '800', color: '#fff' },
  listHeaderSubtitle: { fontSize: 12.5, color: '#FFE3EE', marginTop: 3 },
  timelineRow: { flexDirection: 'row', paddingHorizontal: 16 },
  timelineTrack: { width: 34, alignItems: 'center' },
  timelineDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  timelineDotText: { color: '#fff', fontSize: 11.5, fontWeight: '800' },
  timelineLine: { flex: 1, width: 2, backgroundColor: '#F5D3E0', marginVertical: 4 },
  itemCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    marginLeft: 6,
    shadowColor: '#E84393',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 1,
  },
  itemTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  matkulText: { fontSize: 14.5, fontWeight: '700', color: '#2D3436', flex: 1, marginRight: 8 },
  pertemuanPill: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 10 },
  pertemuanPillText: { fontSize: 11, fontWeight: '700' },
  topikText: { fontSize: 13, color: '#8B8B8B', marginTop: 5 },
  dateRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  dateText: { fontSize: 11.5, color: '#B2B2B2', marginLeft: 4 },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 20, paddingHorizontal: 40 },
  emptyIconWrap: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#FCE4EC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#636E72' },
  emptySubtitle: { fontSize: 13, color: '#A0A0A0', marginTop: 6, textAlign: 'center' },
});
