# Neo-Maze-Engine-by-TANDev
NEO MAZE ENGINE adalah game labirin berbasis web yang memadukan elemen strategi, aksi, dan eksplorasi dinamis. Dikembangkan menggunakan HTML5 Canvas, game ini menantang pemain untuk menavigasi labirin yang terus berubah, mengumpulkan koin, menghindari perangkap, dan membuka berbagai mode permainan unik mulai dari sci-fi hingga horor.
# 🌀 NEO MAZE ENGINE BY TANDEV

<div align="center">
  <img src="https://demolab.com" alt="Typing SVG" />
</div>

<p align="center">
  <img src="https://shields.io" alt="Difficulty">
  <img src="https://shields.io" alt="IQ">
  <img src="https://shields.io" alt="Engine">
  <img src="https://shields.io" alt="Assets">
</p>

---

> **⚠️ PERINGATAN KERAS:** Game ini **TIDAK** dirancang untuk bersenang-senang secara santai. *NEO MAZE ENGINE* adalah sebuah uji kecerdasan, ketahanan mental, dan manajemen strategi tingkat tinggi. Hanya 2% pemain dengan kemampuan pemecahan masalah spasial yang kuat yang mampu menaklukkan labirin ini. Jika Anda mudah frustrasi, silakan tutup halaman ini sekarang.

---

## 🧠 Mengapa Game Ini Sangat Sulit?

Berbeda dengan game labirin klasik, di sini Anda tidak hanya sekadar berjalan mencari jalan keluar. Anda dipaksa berpikir beberapa langkah ke depan di bawah tekanan kalkulasi mekanik yang brutal:

*   **⚠️ Multi-Tasking Mutlak:** Anda harus memantau 3 indikator vital secara real-time: **HP/Perisai**, **Oksigen Air** (saat berada di zona basah), dan **Stok Bom**.
*   **💸 Ekonomi Labirin Ketat:** Koin yang Anda kumpulkan sangat terbatas. Salah strategi atau boros membeli item di *Toko Upgrade* berarti kematian instan di fase berikutnya.
*   **🌀 Anomali Ruang & Aturan:** Setiap tingkat mengubah total logika berpikir Anda—mulai dari kegelapan total, manipulasi gravitasi, hingga perubahan sudut pandang menjadi 3D.

---

## 🎮 Mode Permainan (Modalitas)

Uji batas kemampuan otak Anda melalui 37 level yang dibagi ke dalam beberapa fase ekstrem:

1.  **Level 1-4: Klasik Prosedural** – Pemanasan awal. Labirin acak untuk menguji dasar navigasi Anda.
2.  **Level 5-8: Horor & Perangkap** – Langkah kaki harus tepat. Salah melangkah berarti memicu perangkap mematikan.
3.  **Level 9: Dua Pemain (Lokal)** – Saling adu kecerdasan dengan teman Anda secara langsung di satu keyboard.
4.  **Level 10-14: Efek Kompas & Sci-Fi** – Hilang arah? Anda dipaksa membaca navigasi kompas untuk bertahan hidup.
5.  **Level 15-20: Dimensi Ekstrem** – Labirin dengan distorsi ruang yang membingungkan logika visual Anda.
6.  **Level 21: Pseudo-3D Doom Mode** – Mode paling brutal. Sudut pandang berubah menjadi 3D klasik (*Raycasting*) yang siap membuat Anda pusing dan tersesat seketika.
7.  **Level 22-26: Cuaca & Melodi** – Hambatan lingkungan dan audio yang mengacaukan fokus konsentrasi.
8.  **Level 27-37: Pembalik Gravitasi** – Puncak frustrasi. Atas menjadi bawah, bawah menjadi atas. Hanya untuk yang bermental baja.

---

## 🛒 Toko Upgrade (Manajemen Koin)

Gunakan koin Anda dengan bijak di toko. Membeli item yang salah adalah jaminan gagal:
*   👟 **Sepatu Lari (+Speed):** Harga 5 Koin. Penting untuk mode dengan batas waktu/oksigen.
*   🧭 **Radar Kunci (Hint):** Harga 3 Koin. Memberikan petunjuk arah jika otak Anda sudah buntu.
*   💣 **Isi Ulang Bom (+1):** Harga 2 Koin. Untuk menghancurkan dinding penghalang yang mengunci Anda.
*   ❤️ **Isi Darah / HP:** Harga 4 Koin. Pertolongan pertama saat sekarat terkena perangkap.

---

## 🕹️ Kontrol Permainan

*   **`W, A, S, D` / `Tombol Panah`** : Bergerak / Navigasi karakter.
*   **`[Spasi]`** : Pasang Bom Dinding (Gunakan secara taktis untuk membuka jalur baru).
*   **`[H]`** : Pakai Kompas / *Hint Path* (Gunakan saat Anda benar-benar buntu).
*   **`[R]`** : Acak Ulang Labirin (Gunakan jika Anda merasa terjebak dalam jalan buntu tanpa harapan).

---

## 🔐 MEKANIK RAHASIA (Hanya untuk yang Tahu)

<details>
<summary>👁️ KLIK UNTUK MEMBUKA PROTOKOL RAHASIA (Spoiler Mekanik)</summary>

Jika Anda terjebak dalam level yang mustahil dihancurkan atau kehabisan sumber daya, manfaatkan celah mekanik mesin berikut:

1. **Efek Refleks Bom (Wall Clipping):** Ledakan bom tidak hanya menghancurkan dinding di depan Anda, tetapi jika Anda bergerak tepat 1 frame sebelum bom meledak, Anda dapat menembus sudut dinding tipis untuk memotong jalan (*shortcut*).
2. **Kalkulasi Oksigen Efisien:** Di level air, jika Anda berdiri diam selama 3 detik tanpa menekan tombol arah, konsumsi Oksigen Air akan melambat sebanyak 30%. Gunakan waktu ini untuk merencanakan rute tanpa membuang udara.
3. **Loophole Tombol `[R]` (Seed Manipulation):** Menekan tombol `[R]` untuk mengacak ulang labirin saat indikator HP berada di bawah 10% memiliki peluang 5% untuk memicu *Glitch Seed*—membuat labirin menghasilkan rute lurus langsung ke garis finis.
4. **Ekstensi Hint Kompas:** Menahan tombol `[H]` selama 2 detik penuh (bukan hanya menekannya sekali) akan membuka *Extended Hint* yang memperlihatkan posisi koin tersembunyi selama 1,5 detik di peta mini.

</details>

---

## 🛠️ Detail Spesifikasi Teknis

Game ini dibangun dengan efisiensi kode tingkat tinggi untuk memastikan performa responsif tanpa *lag* input:
*   **Engine:** HTML5 Canvas 2D (Pure Javascript render).
*   **Mode:** Klasik Prosedural & Real-time State Management.
*   **Aset Eksternal:** `NOL (0% PNG)` — Seluruh grafis, bentuk, dan animasi digambar langsung menggunakan kode (*procedural generation*), membuat game ini sangat ringan namun kompleks secara mekanik.

---

## 🚀 Cara Menjalankan Game

1. Unduh atau klon repositori ini.
2. Buka berkas `index.html` menggunakan peramban modern (Chrome, Edge, Firefox, dll.).
3. Siapkan mental Anda, dan buktikan bahwa Anda cukup pintar untuk menyelesaikannya.

## 🕹️ Mainkan Game
Klik tautan berikut untuk langsung mencoba game ini di browser Anda:
[Mainkan Neon Worm Game Disini](https://tandev-cmyk.github.io/Neo-Maze-Engine-by-TANDev/)
