# CultureVerse — Future Heritage Museum

CultureVerse adalah prototipe museum virtual 3D yang mempertemukan eksplorasi warisan budaya Indonesia dengan katalog produk UMKM Nusantara. Pengunjung dapat berjalan di dalam aula museum, melihat peta dan galeri interaktif, membuka informasi wilayah, serta menjelajahi marketplace.

> Proyek ini masih berupa demo. Checkout hanya membuat catatan pesanan simulasi; aplikasi belum memproses pembayaran.

## Fitur

### Museum virtual 3D

- Aula museum bernuansa putih dan emas dengan kubah, plaza, globe Indonesia, minimap, peta lantai, dan lima zona pulau: Sumatera, Jawa, Kalimantan, Sulawesi, dan Papua.
- Peta lantai interaktif menampilkan tujuh kawasan budaya: Sumatra, Jawa, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku, dan Papua.
- Jelajahi informasi 33 provinsi yang disajikan di lima zona pulau, termasuk budaya, sejarah, rumah adat, tarian, pakaian adat, dan makanan khas.
- Galeri warisan menampilkan tema Borobudur, Rumah Gadang, Tari Saman, Tongkonan, batik, Raja Ampat, wayang, dan pakaian adat.
- Artefak 3D yang dapat didekati dan dibuka informasinya, seperti keris, topeng, wayang, gamelan, rumah adat, dan ornamen batik.
- Panel wilayah menyediakan sorotan budaya, kriya/UMKM, dan kuliner.
- Tur Otomatis berpindah antar zona. Paspor Budaya mencatat pulau yang sudah dijelajahi; progres provinsi tersimpan lokal dan disinkronkan ke akun saat login.
- Efek suara, narasi budaya melalui Web Speech API jika suara bahasa Indonesia tersedia di browser, serta pilihan mute.

### Akun, buku tamu, dan statistik

- Pengunjung dapat masuk sebagai tamu atau membuat akun dan login.
- Buku Tamu menerima pesan dan rating, serta menampilkan total kunjungan dan tujuan yang populer.
- Backend menyimpan akun, progres kunjungan, komentar, bookmark, aktivitas, keranjang, dan pesanan di SQLite.

### Marketplace UMKM

- Katalog produk dalam lima kategori: Batik & Tenun, Kriya & Pusaka, Busana Adat, Kuliner Nusantara, serta Alat Musik & Miniatur.
- Cari dan saring produk berdasarkan kategori, kawasan/provinsi, jenis sumber, atau keterkaitan dengan artefak.
- Produk internal tertentu memakai mekanisme **Explore to Unlock**: jelajahi provinsi terkait untuk membukanya.
- Pengguna yang login dapat melihat detail produk, menambahkan produk internal ke keranjang, mengubah jumlah, dan melihat riwayat pesanan.
- Checkout meminta nama penerima dan alamat, lalu menyimpan pesanan berstatus `pending` dan pembayaran `unpaid`. Tidak ada payment gateway.
- Produk mitra Shopee membuka halaman Shopee; pembeliannya dilanjutkan di situs tersebut.

### Pengelolaan dan API

Backend menyediakan endpoint untuk autentikasi, artefak, kategori/produk marketplace, keranjang, pesanan, komentar, bookmark, progres provinsi, dan analitik. Endpoint pengelolaan artefak dan produk tertentu dibatasi untuk admin/kurator. Antarmuka dashboard admin belum tersedia.

Pemeriksaan backend: `http://localhost:4000/api/health`.

## Kontrol

| Aksi | Desktop | Mobile |
|---|---|---|
| Berjalan | `W` `A` `S` `D` atau tombol panah | Joystick kiri |
| Berlari | Tahan `Shift` | Dorong joystick penuh |
| Memutar kamera | Drag mouse di area 3D | Geser sisi kanan layar |
| Membuka zona/artefak terdekat | `E` | Tombol `E` yang muncul |
| Menutup panel | `Esc` | Tombol tutup |
| Panduan kontrol | Ikon bantuan di HUD | Ikon bantuan di HUD |

## Menjalankan versi pengembangan

### Kebutuhan

- Node.js **22.13 atau lebih baru** (backend memakai `node:sqlite`).
- pnpm **9.15.9** (versi proyek tercatat di `package.json`).
- npm untuk memasang dependensi backend.

Dari direktori utama proyek:

```bash
pnpm install
npm --prefix server install
pnpm dev:all
```

Buka **http://localhost:5173**. Frontend berjalan di port `5173`, sedangkan backend berjalan di port `4000`. Biarkan terminal tetap terbuka; tekan `Ctrl+C` untuk menghentikan keduanya.

`pnpm dev:all` menjalankan frontend dan backend sekaligus. Jika ingin menjalankannya terpisah, buka dua terminal:

```bash
# Terminal 1 — frontend
pnpm dev
```

```bash
# Terminal 2 — backend
npm --prefix server run dev
```

Menjalankan `pnpm dev` saja hanya menyalakan frontend. Fitur akun, marketplace, buku tamu, dan data yang memerlukan API membutuhkan backend.

## Build

```bash
pnpm build
npm --prefix server run build
```

Frontend hasil build berada di `dist/`; hasil build backend berada di `server/dist/`. Untuk menjalankan backend hasil build:

```bash
npm --prefix server start
```

Untuk pratinjau frontend hasil build:

```bash
pnpm preview
```

`pnpm preview` hanya menyajikan frontend. Saat deployment, arahkan permintaan `/api` dari web server/reverse proxy ke backend; proxy API di `vite.config.ts` hanya aktif pada server pengembangan Vite.

## Database dan konfigurasi backend

- SQLite dibuat otomatis pada `server/data/museum.db` ketika backend pertama kali dijalankan. Database awal mengisi data demo dan katalog; file database lokal diabaikan Git agar akun, pesanan, dan aktivitas pengguna tidak ikut ter-commit.
- `PORT` mengatur port backend; nilai bawaan `4000`.
- `JWT_SECRET` menandatangani token sesi. Untuk deployment, atur secret acak yang kuat di environment server. Nilai bawaan dalam kode hanya untuk pengembangan lokal.
- Akun kurator demo dibuat saat database baru diinisialisasi (lihat `server/src/db.ts`). Sebelum deployment, ubah kredensial demo dan gunakan database milik deployment.
- Sebagian gambar produk demo dimuat dari URL eksternal, sehingga memerlukan koneksi internet.

Contoh PowerShell untuk mengatur secret pada sesi terminal saat ini:

```powershell
$env:JWT_SECRET = "ganti-dengan-secret-acak-yang-kuat"
pnpm dev:all
```

## Parameter URL

- `?quality=high` memaksa profil grafis tinggi.
- `?quality=low` memaksa profil grafis ringan, berguna untuk perangkat dengan kemampuan terbatas.
- Tanpa parameter, profil dipilih otomatis berdasarkan perangkat.
- `?globe=sumatera` memilih target globe untuk debugging saat pengembangan.

## Teknologi

- Frontend: React 18, TypeScript, Vite, Three.js, React Three Fiber, Drei, dan Rapier.
- Backend: Node.js, Express, dan SQLite melalui `node:sqlite`.
- Autentikasi: kata sandi di-hash dengan scrypt dan sesi memakai token bertanda tangan.

## Struktur proyek

```text
src/
  components/3d/       Scene, arsitektur, globe, avatar, zona, dan galeri
  components/ui/       HUD, panel informasi, buku tamu, dan kontrol mobile
  components/marketplace/ Katalog, detail, keranjang, checkout, dan pesanan
  config/              Tata letak dan profil kualitas
  data/                Data pulau, provinsi, peta, galeri, dan artefak
  state/               State museum dan marketplace
  utils/               API client, suara, geometri, dan tekstur
server/
  src/                 API Express, autentikasi, database, dan data seed
  data/                Database SQLite lokal (dibuat saat backend berjalan)
```

## Catatan konten

Informasi sejarah dan budaya merupakan ringkasan untuk demo dan sebaiknya dikurasi kembali sebelum dipublikasikan. Data produk dan gambar awal juga merupakan data contoh.
