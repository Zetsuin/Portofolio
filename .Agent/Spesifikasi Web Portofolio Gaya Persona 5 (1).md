# Spesifikasi Web Portofolio Gaya Persona 5

Instruksi untuk coding agent tanpa vision · 1 Januari 2027

## 0. Instruksi utama untuk agent

Kamu membangun web portofolio yang terasa seperti menu game JRPG bergaya punk pop ala Persona 5. Kamu tidak bisa melihat gambar, jadi ikuti angka di dokumen ini apa adanya dan jangan menggantinya dengan gaya web umum.

- Stack: Vite, React, CSS biasa, Motion (Framer Motion), SVG inline.
- Kanvas desain: 1920×1080 (16:9). Koordinat di bawah memakai kanvas ini. Di kode, ubah ke persen atau `vw`/`vh`.
- Setiap halaman memenuhi satu layar (`100dvh`), tanpa scroll di desktop. Pindah halaman seperti pindah menu game.
- Jangan pakai: sudut membulat pada panel, bayangan blur, gradien halus pada UI, glassmorphism, grid kartu yang rata, warna pastel.
- Aset harus buatan sendiri. Jangan memakai logo, karakter, musik, atau efek suara Atlus. Kemiripan dikejar lewat bentuk, warna, tipografi, dan gerak.

## 1. Token desain

### Warna

| Token | Hex | Pemakaian | Porsi layar |
| --- | --- | --- | --- |
| `--red` | `#E60012` | latar utama, item aktif | 35% |
| `--black` | `#050505` | panel, siluet | 40% |
| `--white` | `#FFFFFF` | teks, pecahan, outline | 20% |
| `--red-dark` | `#870006` | bayangan datar di latar merah | 3% |
| `--gray` | `#57545E` | item nonaktif, halaman kalender | maks. 2% |
| `--cyan` | `#35C8D8` | ikon segitiga, penanda kecil | di bawah 1% |
| `--pink` | `#E56FC0` | ikon kotak | di bawah 1% |
| `--blue` | `#4A9BE8` | ikon silang, hari Sabtu | di bawah 1% |

Grading: kontras keras, warna datar. Foto atau video latar diberi `filter: grayscale(1) contrast(1.6)` lalu ditimpa `--red` dengan `mix-blend-mode: multiply`.

### Tipografi (Google Fonts)

| Peran | Font | Ukuran di 1920 | Gaya |
| --- | --- | --- | --- |
| Judul halaman | Anton | 140–200px | kapital, tiap huruf diacak |
| Item menu | Anton | 64–96px | kapital, `skewX(-8deg)` |
| Angka besar | Anton | 120–220px | outline ganda |
| Label kecil | Oswald 700 | 24–32px | kapital |
| Isi teks | Rubik 500 | 20–24px | tegak, line-height 1.5 |
| Subjudul Jepang | Noto Sans JP 900 | 22–30px | di bawah label |

### Teks potongan koran (ciri paling penting)

Pecah judul menjadi `span` per huruf. Untuk huruf ke-i pakai pola tetap (jangan acak saat render):

- Rotasi berulang: `-6, 4, -2, 7, -5, 3` derajat.
- Skala berulang: `1.15, 0.9, 1, 0.85, 1.05`.
- Setiap huruf ke-3: kotak putih, huruf hitam. Setiap huruf ke-5: kotak merah, huruf putih. Sisanya putih dengan `-webkit-text-stroke: 8px #050505; paint-order: stroke fill`.
- Huruf antar kotak tumpang tindih `margin-left: -0.05em`.
- Beri `aria-label` berisi kata utuh pada pembungkusnya.

## 2. Bentuk dasar

Semua bentuk bersudut tajam, miring, dan tidak simetris.

```css
.slab   { clip-path: polygon(0 12%, 97% 0, 100% 86%, 4% 100%); }
.spike  { clip-path: polygon(0 50%, 14% 8%, 100% 0, 95% 92%, 12% 78%); }
.banner { clip-path: polygon(3% 0, 100% 10%, 96% 100%, 0 88%); }
.shard  { clip-path: polygon(0 40%, 100% 0, 62% 100%); }
```

- Outline: bungkus elemen dengan induk berwarna putih berbentuk sama, padding 6px. Di luar itu tambah lapisan hitam 6px. `border` tidak mengikuti `clip-path`.
- Bayangan: salinan bentuk berwarna merah atau hitam, digeser `14px 12px`, diputar 2 derajat, tanpa blur.
- Kemiringan panel: antara -12 dan 12 derajat. Dua panel bersebelahan tidak boleh memakai sudut yang sama.

### Pola dan tekstur

- Halftone: `radial-gradient(circle, #fff 35%, transparent 37%) 0 0 / 12px 12px`. Dipakai di rambut siluet dan sudut panel.
- Bintang bertumpuk: SVG `pattern` berisi bintang 5 sudut konsentris, selang-seling hitam dan putih, tebal cincin 14px, petak 260px, diputar 15 derajat.
- Sobekan cat: path SVG bergerigi, isi merah, tepi putih 10px, outline hitam 3px, naik ke kanan 15–20 derajat.
- Pecahan cahaya: 3–5 segitiga putih panjang memancar dari satu titik di luar layar.

## 3. Lapisan (z-index)

| z | Isi | Blend |
| --- | --- | --- |
| 0 | warna dasar merah atau hitam | normal |
| 10 | foto atau video latar dua warna | multiply |
| 20 | baji diagonal hitam dan putih | normal |
| 30 | pola bintang, halftone | normal, opacity 1 |
| 40 | potret atau siluet | normal |
| 50 | panel konten | normal |
| 60 | judul potongan koran | normal |
| 70 | petunjuk tombol di kanan bawah | normal |
| 90 | overlay transisi | normal |
| 100 | kursor kustom | difference |

## 4. Aset

| File | Sumber dan perlakuan |
| --- | --- |
| `portrait.png` | ilustrasi diri pemilik (banner 2576×859, figur di x 1555–2165). Hapus latar merah dan hitam, simpan transparan. Tambah outline putih 10px dengan `drop-shadow` tanpa blur di empat arah. |
| `paint-tear.svg` | gambar ulang sebagai SVG. File JPG asli punya pola kotak-kotak yang tertanam, jangan dipakai langsung. |
| tombol aksi | buat dengan HTML dan SVG, bukan potongan gambar. |
| ikon | segitiga cyan, kotak pink, lingkaran merah, silang biru, di dalam lingkaran hitam 64px berbingkai putih 5px. |

## 5. Struktur halaman

| Rute | Nama di layar | Isi | Metafora |
| --- | --- | --- | --- |
| `/` | TITLE | sapaan, nama, tombol START | layar judul |
| `/menu` | COMMAND | navigasi utama | menu jeda |
| `/about` | STATUS | profil dan statistik | kartu karakter |
| `/projects` | DATA SAVE | daftar proyek | slot simpan |
| `/skills` | SKILL | keahlian dan level | menu pengaturan |
| `/journey` | CALENDAR | riwayat kerja dan pendidikan | kalender kota |
| `/contact` | TALK | kontak | dialog pilihan |

### 5.1 TITLE

- Latar merah. Baji hitam: `polygon(68% 0, 100% 0, 100% 100%, 60% 100%)`.
- Potret: x 1100, tinggi 1080, menempel ke bawah.
- Nama: x 120, y 280, lebar maks. 900, dua baris, potongan koran, rotasi blok -6 derajat.
- Peran: banner hitam 640×90 di x 140, y 660, teks Oswald putih 36px.
- Tombol START: spike putih 420×130 di x 200, y 820. Berdenyut skala 1 ke 1.05 tiap 900ms.

### 5.2 COMMAND

- Latar merah dengan baji hitam dan putih memancar dari x 1400, y 500.
- Potret atau siluet di kanan, x 950–1800.
- Lima item (STATUS, DATA SAVE, SKILL, CALENDAR, TALK) disusun tangga dari y 120, jarak vertikal 170px. Nilai x: 120, 200, 110, 240, 160. Rotasi: -7, 4, -3, 6, -5 derajat.
- Tiap item: slab hitam tinggi 130px, lebar 560px, teks putih 80px, subjudul Jepang 24px.
- Item aktif: slab jadi putih, teks hitam, bayangan merah tua, geser x +40px, skala 1.12, segitiga cyan 40px muncul di kiri.
- Kata COMMAND besar di bawah tengah, potongan koran, rotasi -10 derajat.

### 5.3 STATUS

- Kiri: potret di x 0–800.
- Kanan: panel hitam x 860, y 160, 960×720, bentuk banner.
- Header: label peran, nama, dan `LV.` berisi tahun pengalaman. Angka level 160px.
- Lima statistik sebagai pentagon radar: isi merah, garis putih 6px, label potongan koran.
- Bio maksimal 60 kata.

### 5.4 DATA SAVE (proyek)

- Judul DATA SAVE di kiri atas (x 40, y 30), rotasi -8 derajat.
- Daftar baris miring -8 derajat, lebar 1700px, mulai x 200. Nomor `No.1`, `No.2` pada tab hitam di kiri tiap baris.
- Baris nonaktif: putih, tinggi 120px, garis hitam 10px di atas dan bawah.
- Baris aktif: merah berbingkai putih, tinggi 300px, berisi tahun besar (140px), nama proyek, tumpukan teknologi, peran, dan thumbnail.
- Slot kosong bertuliskan NONE abu-abu. Proyek selesai diberi stempel COMPLETED miring.
- Di latar hitam, agar baris merah menonjol.
- Enter membuka detail: panel putih masuk dari kanan, lebar 60%, berisi masalah, solusi, hasil, tautan.

### 5.5 SKILL

- Latar hitam, foto gelap di kanan atas, tepi sobek putih di bawah setinggi 220px.
- Baris keahlian di tengah, nama rata kanan di x 880, indikator mulai x 920, jarak baris 70px, tiap baris bergeser x +8px dari baris atasnya.
- Indikator: kotak putih 200×52 miring, berisi `RANK 1` sampai `RANK 10`. Rank 10 ditulis `MAX`.
- Baris aktif: pita merah di belakang nama.

### 5.6 CALENDAR

- Latar: kota isometrik monokrom abu gelap (SVG sendiri) dengan langit ungu tua berbintang dan titik lampu merah.
- Tiap pengalaman adalah penanda: angka tahun besar hitam berbingkai putih, di bawahnya label kertas putih.
- Disusun melengkung seperti busur. Penanda aktif di tengah, skala 1.6. Lainnya skala 0.8–1.
- Kanan bawah: kotak detail hitam 760×220 dengan batang progres merah.
- Geser kiri atau kanan untuk berpindah tahun.

### 5.7 TALK

- Latar ruangan gelap (foto sendiri, dibuat redup 60%).
- Potret close-up di kanan dalam bingkai diagonal bergaris putih 16px: `polygon(22% 0, 100% 0, 100% 100%, 0 100%)`, lebar 720px.
- Kotak dialog: x 160, y 720, 1000×260, hitam, outline putih bergerigi. Tab nama abu-abu miring di atasnya. Teks muncul seperti mesin tik, 25ms per karakter.
- Dua pilihan balon tajam di y 420 dan 540: `Kirim email` (putih) dan `Lihat GitHub` (hitam).
- Form kontak muncul setelah memilih email.

### Petunjuk tombol (semua halaman)

Kanan bawah, jarak 40px: ikon silang dan `Back`, ikon lingkaran dan `Confirm`. Keduanya bisa diklik.

## 6. Gerak dan transisi

Referensi animasi berdurasi 6 detik, 20fps. Polanya: panel diagonal dan siluet menyapu layar, lalu item terbang masuk berurutan dari sisi berbeda dan berhenti mendadak. Durasi di bawah adalah perkiraan yang disarankan.

| Momen | Gerak | Durasi | Easing |
| --- | --- | --- | --- |
| Keluar halaman | panel hitam lalu merah menyapu diagonal dari kiri, jeda antar panel 60ms | 260ms | `cubic-bezier(.7,0,.3,1)` |
| Puncak transisi | siluet hitam berlari atau berpose melintas, rute diganti di sini | 200ms | linear |
| Masuk halaman | panel keluar ke kanan | 260ms | sama |
| Item menu masuk | dari x ±600px, rotasi ±15 derajat, jeda 45ms per item | 320ms | `cubic-bezier(.2,1.6,.4,1)` |
| Judul masuk | tiap huruf jatuh dari skala 2 ke 1, jeda 30ms | 220ms | sama |
| Hover atau fokus | geser 40px dan skala 1.12 | 110ms | ease-out |
| Konfirmasi | kilat putih lalu item terlempar ke kanan | 180ms | ease-in |
| Idle | teks dan bintang bergetar 1–2px, pola bintang bergeser pelan | 125ms per langkah | `steps(2)` |

Pada `prefers-reduced-motion`, ganti semua dengan fade 150ms.

## 6A. Aset hidup dengan Motion (wajib)

Setiap halaman harus tetap bergerak saat pengguna diam. Pakai paket `motion` (penerus Framer Motion) dengan `import { motion, AnimatePresence, useReducedMotion } from "motion/react"`. Angka di bawah adalah titik awal yang bisa disetel.

| Aset | Gerak saat diam | Siklus |
| --- | --- | --- |
| Potret | napas: `scale` 1 ke 1.012, `y` 0 ke -6px, asal di bawah tengah | 3,2s |
| Outline potret | lapisan merah di belakang melompat `x` -8, 6, -4px | 0,6s, patah-patah |
| Judul potongan koran | tiap huruf bergantian rotasi ±3 derajat | 0,5s, patah-patah |
| Pola bintang | berputar 360 derajat | 60s, linear |
| Halftone | `backgroundPosition` bergeser 24px | 4s, linear |
| Sobekan cat | `scaleX` 1 ke 1.02, `skewY` ±0,6 derajat | 2,4s |
| Pecahan cahaya | `opacity` 0.7 ke 1, `rotate` ±1,5 derajat | 1,8s |
| Slab item aktif | bayangan merah bergetar ±3px, segitiga cyan berputar | 0,4s dan 2s |
| Tombol START | `scale` 1 ke 1.05 | 0,9s |
| Lampu kota di CALENDAR | `opacity` 0.3 ke 1, jeda acak tetap per titik | 1,5s |
| Panah lanjut dialog | `y` 0 ke 8px | 0,7s |

Pola dasar:

```jsx
const reduce = useReducedMotion();

// napas potret
<motion.img
  src="/portrait.png"
  alt="Potret pemilik"
  style={{ transformOrigin: "50% 100%" }}
  animate={reduce ? undefined : { scale: [1, 1.012, 1], y: [0, -6, 0] }}
  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
/>

// getaran huruf patah-patah (i = urutan huruf)
<motion.span
  style={{ display: "inline-block" }}
  animate={reduce ? undefined : { rotate: [-3, 3] }}
  transition={{ duration: 0.25, delay: i * 0.04, repeat: Infinity,
    repeatType: "mirror", ease: () => 0 }}
/>

// item menu: masuk berurutan, lalu bereaksi
<motion.button
  initial={{ x: i % 2 ? 600 : -600, rotate: i % 2 ? 15 : -15 }}
  animate={{ x: 0, rotate: ROTASI[i] }}
  transition={{ type: "spring", stiffness: 520, damping: 28, delay: i * 0.045 }}
  whileHover={{ x: 40, scale: 1.12 }}
  whileFocus={{ x: 40, scale: 1.12 }}
  whileTap={{ scale: 0.96 }}
/>
```

Aturan:

- Gerak diam harus kecil. Gerak besar hanya untuk masuk, keluar, dan pilihan.
- Maksimal 6 animasi berulang terlihat sekaligus. Huruf dalam satu judul dihitung satu.
- Pisahkan gerak masuk (pembungkus luar) dari gerak diam (elemen dalam) agar `transform` tidak saling menimpa.
- Bungkus rute dengan `AnimatePresence mode="wait"` untuk transisi keluar dan masuk.
- Pada `prefers-reduced-motion`, semua animasi berulang dimatikan.

## 7. Interaksi, suara, responsif

- Keyboard: panah atau W/S pindah item, Enter konfirmasi, Esc kembali. Hover mouse sama dengan fokus keyboard.
- Suara: buat sendiri (klik pendek, sapuan, konfirmasi). Default mati, ada tombol SOUND.
- Di bawah 768px: satu kolom, boleh scroll, potret jadi latar atas setinggi 45dvh, item menu lebar 88%, rotasi dibatasi 4 derajat, target sentuh minimal 48px.
- Aksesibilitas: item menu memakai `a` atau `button` asli, fokus terlihat, kontras teks minimal 4.5:1.
- Performa: animasikan hanya `transform`, `opacity`, dan `clip-path`. Gambar WebP, total awal di bawah 1.5MB.

## 8. Urutan kerja dan pemeriksaan

1. Token, font, komponen `RansomText`, `Slab`, `ButtonHint`.
2. Transisi halaman.
3. COMMAND, lalu TITLE, DATA SAVE, dan sisanya.
4. Responsif dan aksesibilitas.

Karena tidak bisa melihat hasil, periksa lewat kode atau Playwright:

- [ ] Tidak ada `border-radius` pada panel.
- [ ] Tidak ada `box-shadow` dengan blur.
- [ ] Semua warna berasal dari token.
- [ ] Setiap judul memakai `RansomText`.
- [ ] Tidak ada teks yang keluar layar pada 1920×1080, 1366×768, dan 390×844.
- [ ] Kotak batas antar item menu tidak menutupi teks item lain.
- [ ] Semua halaman bisa dijelajahi hanya dengan keyboard.

Setelah tiap halaman, simpan screenshot untuk dinilai pemilik.

## 9. Data yang diisi pemilik

Nama, peran, bio, daftar proyek, daftar keahlian beserta rank, riwayat, email, dan tautan sosial. Simpan di `src/data.js`. Selama kosong, pakai placeholder yang jelas.

## 10. Referensi luar

- [Game UI Database](https://www.gameuidatabase.com/): cari Persona 5 untuk membandingkan layar menu.
- [Siliconera: rahasia desain UI Persona 5](https://www.siliconera.com/atlus-reveals-design-secrets-behind-persona-5s-distinctive-ui/): cara berpikir Atlus soal warna dan menu.
- [Kolom Sakurai tentang tujuan UI](https://sourcegaming.info/2016/11/24/the-aims-of-ui-sakurais-famitsu-column-vol-515/): gaya lawan keterbacaan.
- [Studi visual UI Persona 5 Royal, UNIKOM](https://ojs.unikom.ac.id/index.php/divagatra/article/download/12339/4353): bahasa Indonesia, membahas pengaruh punk.

## 11. Infrastruktur

Situs ini SPA statis tanpa server dan tanpa database. Vite dan React dipilih karena ringan, dan transisi antarmenu mudah dikendalikan.

| Bagian | Pilihan | Versi (dicek 1 Januari 2027) |
| --- | --- | --- |
| Runtime | Node.js | 22.22 ke atas, disarankan 24 LTS |
| Build | `vite` dan `@vitejs/plugin-react` | 8.4.6 dan 6.4.0 |
| UI | `react`, `react-dom` | 19.3.1 |
| Rute | `react-router` | 8.5.5 |
| Animasi | `motion` | 15.1.0 |
| Font | `@fontsource/anton`, `oswald`, `rubik`, `noto-sans-jp` | terbaru |
| Gaya | CSS Modules dan `tokens.css` | bawaan Vite |
| Uji | `@playwright/test` | 1.66.1 |
| Hosting | Vercel | semua rute diarahkan ke `index.html` |

```bash
npm create vite@latest portfolio -- --template react
cd portfolio
npm i react@19.3.1 react-dom@19.3.1 react-router@8.5.5 motion@15.1.0
npm i @fontsource/anton @fontsource/oswald @fontsource/rubik @fontsource/noto-sans-jp
npm i -D @playwright/test@1.66.1
```

## 12. Struktur folder dan penempatan aset

```text
public/
  assets/
    portrait/banner.jpg      (Design1.jpeg asli)
    portrait/portrait.png    (versi transparan, disiapkan pemilik)
    projects/<slug>.webp     (1280x720)
    bg/city.svg
    bg/room.webp
    sfx/move.ogg confirm.ogg swipe.ogg
    cv.pdf
src/
  data.js
  styles/tokens.css global.css
  components/ RansomText Slab ButtonHint Transition StarPattern PaintTear MenuItem Dialog SoundToggle
  pages/ Title Command Status DataSave Skill Calendar Talk NotFound
  hooks/ useMenuKeys.js useSfx.js
  App.jsx main.jsx
```

| Aset | Halaman | Penempatan |
| --- | --- | --- |
| `portrait.png` | TITLE, COMMAND, STATUS | kanan, kanan, kiri; menempel bawah |
| `banner.jpg` | cadangan TITLE | `object-fit: cover; object-position: 72% 0`, latar halaman `#CB0101` di kiri dan hitam di kanan |
| `PaintTear` | TITLE, DATA SAVE | di belakang nama dan judul |
| `StarPattern` | STATUS, TALK | sisi yang berseberangan dengan potret |
| `city.svg` | CALENDAR | layar penuh |
| `room.webp` | TALK | layar penuh, diredupkan |

Jika `portrait.png` belum ada, pakai `banner.jpg`. Agent tidak boleh memotong latar dengan menebak koordinat.

## 13. Isi konten (`src/data.js`)

Nama `FLEWZZR` diambil dari referensi `Design2` sebagai dugaan. Ganti jika salah. Teks dalam kurung siku wajib diganti pemilik, dan agent tidak boleh mengarang isinya.

```js
export const profile = {
  nickname: 'FLEWZZR',
  fullName: '[Nama lengkap]',
  role: '[Peran, mis. Front-end Developer]',
  location: '[Kota]',
  level: 1, // tahun pengalaman
  bio: 'Halo, saya [nama], [peran] di [kota]. Saya membuat [jenis karya] dengan [teknologi utama]. Saat ini saya sedang [fokus sekarang].',
  stats: { Craft: 3, Logic: 3, Design: 3, Speed: 3, Teamwork: 3 }, // 1-5
};
export const projects = [
  { slug: 'proyek-1', title: '[Judul]', year: 2026, status: 'completed',
    role: '[Peran]', stack: ['[Tech]'], problem: '[Masalah]',
    solution: '[Solusi]', result: '[Hasil]', demo: '', repo: '' },
];
export const skills = [{ name: '[Keahlian]', rank: 5 }]; // 1-10
export const journey = [{ year: 2026, title: '[Posisi]', place: '[Tempat]', desc: '[Ringkasan]' }];
export const contact = { email: '[email]', github: '', linkedin: '', discord: '', pinterest: '', whatsapp: '' };
```

Tautan kosong tidak ditampilkan.

## 14. Alur menu dan interaksi

Alur: TITLE, tekan START, COMMAND, pilih menu, halaman, tekan Back, COMMAND.

| Halaman | Aksi | Hasil |
| --- | --- | --- |
| TITLE | klik START atau Enter | transisi ke `/menu` |
| COMMAND | panah, W/S, hover | pindah item aktif, bunyi `move` |
| COMMAND | Enter atau klik | bunyi `confirm`, transisi ke rute |
| STATUS | tombol CV | unduh `cv.pdf`, disembunyikan jika file tidak ada |
| DATA SAVE | atas atau bawah | baris aktif membesar |
| DATA SAVE | Enter | panel detail terbuka, Esc menutup dan fokus kembali ke baris |
| SKILL | atas atau bawah | pita merah pindah, keterangan muncul |
| CALENDAR | kiri, kanan, geser jari | penanda pindah ke tengah |
| TALK | Enter saat teks berjalan | teks langsung lengkap |
| TALK | `Kirim email` | form nama dan pesan, lalu membuka `mailto:` |
| TALK | `Lihat GitHub` | tab baru |
| Semua | Esc | tutup panel, atau kembali ke `/menu` |

Rute yang tidak dikenal menampilkan NotFound dengan judul LOST? dan tombol ke `/menu`. Memuat langsung rute mana pun harus berfungsi.

## 15. Perintah mulai untuk agent

> Bangun portofolio sesuai seluruh dokumen ini. Kerjakan berurutan: (1) setup bagian 11 dan 12, (2) token dan komponen dasar, (3) transisi, (4) COMMAND, TITLE, STATUS, DATA SAVE, SKILL, CALENDAR, TALK, NotFound, (5) animasi bagian 6A, (6) responsif, aksesibilitas, dan uji Playwright. Setelah tiap tahap, jalankan `npm run build`, perbaiki error, lalu laporkan hasil dan screenshot. Jangan mengarang data pribadi. Jika aset tidak ada, buat placeholder SVG bergaya sama dan catat di `TODO.md`.

Selesai berarti: build tanpa error, checklist bagian 8 lolos, dan semua rute bisa dibuka langsung di hosting.

## 16. Engine teks Persona 5 (dipasang di proyek)

Jangan menyematkan kedua situs lewat iframe. Logikanya di-port ke proyek ini. Bagian ini menggantikan aturan lain jika bertentangan.

| Engine | Sumber | Lisensi kode | Dipakai untuk |
| --- | --- | --- | --- |
| Nama potongan koran | [skyventuree/p5cc](https://github.com/skyventuree/p5cc), dari LzxHahaha/persona5 | MIT | nama di TITLE dan STATUS saja |
| Kotak dialog | [opennoise1/p5-dialogue-generator](https://github.com/opennoise1/p5-dialogue-generator) (p5generator.com) | ISC menurut `package.json` | beberapa teks saja |

Gambar kotak dialog, portrait, logo, dan font komersial dari kedua repo tidak disalin, karena lisensi kode tidak mencakup aset Atlus atau font tersebut. Cantumkan kedua kredit dan teks lisensinya di `THIRD_PARTY.md`, serta tulisan fan-made di footer.

### 16.1 `src/lib/ransom.js`

Kode ini sudah diuji render di Chromium.

```js
// Port of BoxText/BoxChar: skyventuree/p5cc (MIT), originally LzxHahaha/persona5 (MIT)
const RED = '#E5191C', WHITE = '#FDFDFD', BLACK = '#0F0F0F';
function seeded(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5) >>> 0) / 4294967296;
}
export function drawRansom(canvas, text, { size = 120, font = 'Anton', gap = 5, pad = 40 } = {}) {
  const rnd = seeded(text), ctx = canvas.getContext('2d');
  const chars = [...text];
  const red = new Set();
  for (let i = 1; i < chars.length; i += 5)
    for (let j = i; j < i + 4 && j < chars.length; j++)
      if (rnd() > 0.6) { red.add(j); break; }
  const items = chars.map((ch, i) => {
    if (!ch.trim()) return null;
    const first = i === 0;
    const angle = -Math.floor(rnd() * 10);
    const a = first ? angle : angle * (rnd() > 0.5 ? 1 : -1);
    const fs = size * (first ? 1.1 : 1 - Math.floor(rnd() * 3) / 10);
    ctx.font = `${fs}px ${font}`;
    const m = ctx.measureText(ch);
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const r = (Math.abs(a) * Math.PI) / 180, k = first ? 1.4 : 1.2;
    return { ch, first, a, fs, m, w, h, red: red.has(i),
      bw: (w * Math.cos(r) + h * Math.sin(r)) * k, bh: (h * Math.cos(r) + w * Math.sin(r)) * k };
  });
  canvas.width = Math.ceil(items.reduce((s, c) => s + (c ? c.bw + gap : gap * 4), pad * 2));
  canvas.height = Math.ceil(Math.max(...items.map(c => (c ? c.bh : 0))) + pad * 2);
  let x = pad;
  const cy = canvas.height / 2;
  const turn = (deg, cx) => { ctx.translate(cx, cy); ctx.rotate((deg * Math.PI) / 180); ctx.translate(-cx, -cy); };
  for (const c of items) {
    if (!c) { x += gap * 4; continue; }
    const cx = x + c.bw / 2;
    const box = (color, k) => { ctx.fillStyle = color; ctx.fillRect(cx - (c.bw * k) / 2, cy - (c.bh * k) / 2, c.bw * k, c.bh * k); };
    ctx.save();
    if (c.first) { turn(c.a - 5, cx); box(BLACK, 1); turn(c.a + 3, cx); box(RED, 0.85); turn(c.a + 2, cx); }
    else { turn(c.a + 1, cx); box(BLACK, 1); turn(-1, cx); }
    ctx.font = `${c.fs}px ${font}`;
    ctx.fillStyle = c.red && !c.first ? RED : WHITE;
    ctx.fillText(c.ch, cx - c.w / 2 + c.m.actualBoundingBoxLeft, cy + (c.m.actualBoundingBoxAscent - c.m.actualBoundingBoxDescent) / 2);
    ctx.restore();
    x += c.bw + gap;
  }
}
```

### 16.2 `src/components/RansomName.jsx`

```jsx
import { useEffect, useRef } from 'react';
import { drawRansom } from '../lib/ransom';

export default function RansomName({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    let alive = true;
    document.fonts.load('120px Anton').then(() => alive && drawRansom(ref.current, text));
    return () => { alive = false; };
  }, [text]);
  const o = '#fff';
  return <canvas ref={ref} role="img" aria-label={text} style={{ maxWidth: '100%',
    filter: `drop-shadow(4px 0 ${o}) drop-shadow(-4px 0 ${o}) drop-shadow(0 4px ${o}) drop-shadow(0 -4px ${o})` }} />;
}
```

Judul lain tetap memakai `RansomText` dari bagian 1.

### 16.3 `DialogueBox` (`src/components/DialogueBox.jsx`)

Diadaptasi dari p5generator dengan bentuk gambar sendiri.

- Ukuran dasar 955×250, diskalakan mengikuti lebar layar.
- Badan: `polygon(6% 22%, 100% 8%, 93% 92%, 0 100%)`, hitam, dengan lapisan putih 8px lalu hitam 6px di luarnya.
- Tab nama di kiri atas, putih, diputar -14.65 derajat, teks hitam.
- Ubin nama: kotak hitam di belakang huruf tertentu dengan huruf putih. Satu ubin untuk nama 2–7 huruf, dua untuk 8–15, tiga untuk 16 atau lebih. Posisi huruf tetap untuk nama yang sama.
- Isi: maksimal 3 baris, Rubik 500 putih 24px, mesin tik 25ms per karakter.
- Pembaca layar menerima teks lengkap sekaligus, bukan per karakter.

```jsx
<DialogueBox speaker="FLEWZZR" text={'Selamat datang.\nPilih menu untuk melihat karyaku.'} />
```

### 16.4 Teks yang memakai dialog

| Tempat | Dialog | Contoh isi |
| --- | --- | --- |
| TITLE | sapaan | Selamat datang. Tekan START. |
| COMMAND | petunjuk item aktif | Mau lihat proyekku? |
| STATUS | bio | isi `profile.bio` |
| DATA SAVE | saat membuka proyek | Buka catatan proyek ini? |
| TALK | percakapan kontak | Ada yang ingin dibicarakan? |
| NotFound | tersesat | Sepertinya kita salah jalan. |

Daftar, label, statistik, detail proyek, dan form tetap teks biasa agar mudah dibaca.
