# 📅 Jadwal Kuliah App

Aplikasi **Sistem Jadwal Kuliah** dibuat menggunakan **React Native (Expo)** dengan data statis (hardcode), sebagai pemenuhan Tugas Praktikum Pemrograman Mobile — *Handling Lists & Data Rendering*.

Aplikasi ini mendemonstrasikan tiga teknik rendering list yang berbeda dalam satu proyek: `.map()`, `FlatList`, dan `SectionList`.

## ✨ Fitur & Halaman

### 1. Ringkasan Matkul (`.map()`)
Menampilkan seluruh mata kuliah semester ini dari array statis menggunakan `.map()`. Setiap kartu menampilkan nama mata kuliah, kode, jumlah SKS, dan dosen pengampu, dengan `key` unik per item.

### 2. Daftar Pertemuan (`FlatList`)
Menampilkan 20 pertemuan dari seluruh mata kuliah. Mengimplementasikan keempat props wajib:
- `keyExtractor` → key unik berbasis `item.id`
- `ItemSeparatorComponent` → garis pemisah antar item
- `ListHeaderComponent` → judul & ringkasan jumlah pertemuan di atas daftar
- `ListEmptyComponent` → tampilan khusus jika data kosong (coba ubah `DATA_PERTEMUAN` di `DaftarPertemuanScreen.js` menjadi `[]` untuk melihat efeknya)

### 3. Jadwal Mingguan (`SectionList`)
Menampilkan jadwal kuliah dikelompokkan per hari (Senin, Selasa, Rabu). Header setiap seksi memiliki gaya gelap yang kontras (`sticky header`) agar nama hari mudah dibedakan dari item jadwal.

## 🗂️ Struktur Proyek

```
JadwalKuliahApp/
├── App.js                          # Bottom tab navigation (3 halaman)
├── src/
│   ├── data/
│   │   └── scheduleData.js         # Semua data statis (courses, meetings, weeklySchedule)
│   └── screens/
│       ├── RingkasanMatkulScreen.js
│       ├── DaftarPertemuanScreen.js
│       └── JadwalMingguanScreen.js
├── app.json
├── babel.config.js
└── package.json
```

## 🚀 Cara Menjalankan

```bash
npm install
npx expo start
```

Scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `a` untuk membuka di emulator Android / `i` untuk simulator iOS.

## 🛠️ Teknologi

- React Native (Expo SDK 54, React Native 0.81, React 19.1)
- React Navigation (Bottom Tabs)
- @expo/vector-icons

## 👩‍💻 Identitas

- Nama: Nisa Rahmadani
- NIM: 233510248
- Program Studi: Teknik Informatika — Universitas Nusantara
- Mata Kuliah: Pemrograman Mobile
