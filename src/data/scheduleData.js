// src/data/scheduleData.js
// Semua data pada aplikasi ini bersifat statis (hardcode) sesuai ketentuan tugas.

// ==============================
// A. Data Ringkasan Mata Kuliah (untuk halaman .map())
// ==============================
export const courses = [
  {
    id: 'MK-01',
    kode: 'IF-401',
    nama: 'Pemrograman Mobile',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
    warna: '#E84393',
    icon: 'phone-portrait-outline',
  },
  {
    id: 'MK-02',
    kode: 'IF-312',
    nama: 'Basis Data Lanjut',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
    warna: '#FF6B9D',
    icon: 'server-outline',
  },
  {
    id: 'MK-03',
    kode: 'IF-405',
    nama: 'Kecerdasan Buatan',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
    warna: '#C2185B',
    icon: 'hardware-chip-outline',
  },
  {
    id: 'MK-04',
    kode: 'IF-308',
    nama: 'Jaringan Komputer',
    sks: 2,
    dosen: 'Dr. Putri Indah',
    warna: '#F06292',
    icon: 'wifi-outline',
  },
  {
    id: 'MK-05',
    kode: 'IF-402',
    nama: 'Rekayasa Perangkat Lunak',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
    warna: '#EC407A',
    icon: 'construct-outline',
  },
];

// ==============================
// B. Data Daftar Pertemuan (untuk halaman FlatList)
// Total 20 pertemuan (4 pertemuan x 5 mata kuliah) - Semester Ganjil
// ==============================
export const meetings = [
  { id: 'P-01', matkul: 'Pemrograman Mobile', pertemuanKe: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025' },
  { id: 'P-02', matkul: 'Basis Data Lanjut', pertemuanKe: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'P-03', matkul: 'Kecerdasan Buatan', pertemuanKe: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'P-04', matkul: 'Jaringan Komputer', pertemuanKe: 1, topik: 'Konsep Dasar Jaringan', tanggal: '9 Sep 2025' },
  { id: 'P-05', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 1, topik: 'Pengantar SDLC', tanggal: '10 Sep 2025' },
  { id: 'P-06', matkul: 'Pemrograman Mobile', pertemuanKe: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'P-07', matkul: 'Basis Data Lanjut', pertemuanKe: 2, topik: 'Normalisasi Database', tanggal: '12 Sep 2025' },
  { id: 'P-08', matkul: 'Kecerdasan Buatan', pertemuanKe: 2, topik: 'Algoritma Pencarian', tanggal: '13 Sep 2025' },
  { id: 'P-09', matkul: 'Jaringan Komputer', pertemuanKe: 2, topik: 'Model OSI & TCP/IP', tanggal: '16 Sep 2025' },
  { id: 'P-10', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 2, topik: 'Requirement Engineering', tanggal: '17 Sep 2025' },
  { id: 'P-11', matkul: 'Pemrograman Mobile', pertemuanKe: 3, topik: 'State & Lifecycle', tanggal: '18 Sep 2025' },
  { id: 'P-12', matkul: 'Basis Data Lanjut', pertemuanKe: 3, topik: 'Query Kompleks & Join', tanggal: '19 Sep 2025' },
  { id: 'P-13', matkul: 'Kecerdasan Buatan', pertemuanKe: 3, topik: 'Machine Learning Supervised', tanggal: '20 Sep 2025' },
  { id: 'P-14', matkul: 'Jaringan Komputer', pertemuanKe: 3, topik: 'Subnetting & Routing', tanggal: '23 Sep 2025' },
  { id: 'P-15', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 3, topik: 'UML & Diagram Use Case', tanggal: '24 Sep 2025' },
  { id: 'P-16', matkul: 'Pemrograman Mobile', pertemuanKe: 4, topik: 'Handling List & Rendering Data', tanggal: '25 Sep 2025' },
  { id: 'P-17', matkul: 'Basis Data Lanjut', pertemuanKe: 4, topik: 'Indexing & Optimasi Query', tanggal: '26 Sep 2025' },
  { id: 'P-18', matkul: 'Kecerdasan Buatan', pertemuanKe: 4, topik: 'Neural Network Dasar', tanggal: '27 Sep 2025' },
  { id: 'P-19', matkul: 'Jaringan Komputer', pertemuanKe: 4, topik: 'Keamanan Jaringan', tanggal: '30 Sep 2025' },
  { id: 'P-20', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 4, topik: 'Testing & Deployment', tanggal: '1 Okt 2025' },
];

// ==============================
// C. Data Jadwal Mingguan (untuk halaman SectionList)
// Dikelompokkan berdasarkan hari
// ==============================
export const weeklySchedule = [
  {
    title: 'Senin',
    data: [
      { id: 'S-01', matkul: 'Pemrograman Mobile', ruang: 'A201', jamMulai: '08.00', jamSelesai: '10.30', warna: '#E84393' },
      { id: 'S-02', matkul: 'Kecerdasan Buatan', ruang: 'B102', jamMulai: '13.00', jamSelesai: '15.30', warna: '#C2185B' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'S-03', matkul: 'Basis Data Lanjut', ruang: 'C301', jamMulai: '09.00', jamSelesai: '11.30', warna: '#FF6B9D' },
      { id: 'S-04', matkul: 'Jaringan Komputer', ruang: 'Lab Jaringan', jamMulai: '13.00', jamSelesai: '14.40', warna: '#F06292' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'S-05', matkul: 'Rekayasa Perangkat Lunak', ruang: 'A301', jamMulai: '10.00', jamSelesai: '12.30', warna: '#EC407A' },
    ],
  },
];
