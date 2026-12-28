# 👑 AETHERIA NEXUS

> **Next-Gen Web Arcade Suite** — Portal game berbasis web berkecepatan tinggi dengan antarmuka futuristik dan pengalaman bermain layar penuh tanpa batas.

---

## ✨ Fitur Utama

* **⚡ Theater Mode Eksklusif:** Jalankan permainan langsung di dalam peramban melalui tampilan *overlay* imersif lengkap dengan kontrol **Muat Ulang**, **Layar Penuh (Fullscreen)**, dan pintasan tombol `Esc`.
* **🔍 Pencarian & Filter Instan:** Temukan koleksi permainan dengan cepat berdasarkan kategori maupun kata kunci secara *real-time*.
* **🎨 Estetika Glassmorphism & 3D Interaktif:** Tampilan gelap modern dengan efek cahaya aurora, partikel bintang dinamis, serta respons kemiringan kartu 3D (*3D Tilt*) saat diarahkan kursor.
* **📱 Desain Responsif Multi-Perangkat:** Tata letak adaptif yang nyaman diakses dari ponsel pintar, tablet, layar lipat (*foldable*), hingga monitor lebar.
* **♿ Ramah Aksesibilitas & Performa:** Otomatis menyesuaikan animasi berdasarkan preferensi gerakan perangkat (*Reduced Motion*) dan mengoptimalkan interaksi layar sentuh.

---

## 🚀 Cara Menjalankan

1. **Unduh atau kloning** repositori ini ke perangkat Anda.
2. Pastikan seluruh aset dan folder pendukung berada dalam struktur direktori yang sesuai.
3. Buka file `index.html` menggunakan peramban web modern (*Chrome, Edge, Firefox, Safari*), atau jalankan melalui *local server* (seperti **Live Server** di VS Code).

---

## 🧩 Menambahkan Koleksi Baru

Portal ini dirancang secara modular. Untuk menambahkan entri baru ke dalam lobi:

1. Siapkan folder atau file HTML5 game Anda di dalam direktori proyek.
2. Salin salah satu blok elemen `<div class="game-card">` di dalam `index.html`.
3. Sesuaikan atribut `data-title`, `data-category`, dan `data-url` menuju lokasi file game baru Anda.

---

## 🛠️ Teknologi yang Digunakan

* **HTML5 & CSS3** (Custom Properties, CSS Grid, Glassmorphism, Safe-Area Insets)
* **Vanilla JavaScript** (HTML5 Canvas Particle Engine, Dynamic Filtering, Fullscreen API)
* **Tipografi & Pustaka UI:** Orbitron, Plus Jakarta Sans, [Lucide Icons](https://lucide.dev), dan [Vanilla-Tilt.js](https://github.io)
