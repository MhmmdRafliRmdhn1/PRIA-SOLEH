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
- Backend menyimpan akun, progres kunjungan, komentar, bookmark, aktivitas, keranjang, dan pesanan. Lokal memakai SQLite; deployment memakai Cloudflare D1.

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

- Node.js **22.13 atau lebih baru** (backend lokal memakai `node:sqlite`).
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

`pnpm preview` hanya menyajikan frontend. Proxy API di `vite.config.ts` hanya aktif pada server pengembangan Vite.

## Deployment gratis: Cloudflare Workers + D1 dan Vercel

Backend Express dapat dijalankan sebagai Cloudflare Worker dengan database D1; frontend tetap dapat dipasang di Vercel. Database D1 yang baru dibuat akan diisi katalog awal saat Worker pertama kali dijalankan. Data dari SQLite lokal tidak otomatis dipindahkan.

### 1. Hubungkan Worker ke D1

1. Di Cloudflare, buat database D1 bernama `pria-soleh-db` (atau sesuaikan nama dan `database_id` di `server/wrangler.jsonc`).
2. Dari folder `server`, deploy backend:

   ```bash
   npm install
   npx wrangler deploy
   ```

   Jika belum pernah menghubungkan Wrangler, jalankan `npx wrangler login` terlebih dahulu. Pastikan database ID di `wrangler.jsonc` sama dengan ID D1 pada dashboard.
3. Di pengaturan Worker, tambahkan Secret `JWT_SECRET` dengan nilai acak yang panjang. Jangan menaruh secret ini di Vercel atau di kode sumber.
4. Salin alamat Worker yang berakhiran `workers.dev`, misalnya `https://pria-soleh-api.<subdomain>.workers.dev`.

### 2. Hubungkan frontend Vercel ke Worker

Tambahkan Environment Variable `VITE_API_BASE_URL` pada **Project Settings → Environment Variables** di proyek Vercel, isi dengan alamat Worker tanpa garis miring di akhir, pilih Production (dan Preview bila diperlukan), lalu simpan. Redeploy frontend agar nilai tersebut masuk ke hasil build.

Frontend yang baru dibuild akan mengirim permintaan API ke Worker. Jika UI Vercel yang terlihat hanya halaman **Environments**, itu halaman pengelolaan environment, bukan variabel; buka **Settings → Environment Variables** pada proyek.

### Menjalankan Worker lokal

```bash
cd server
npm install
npm run dev:worker
```

Wrangler akan meminta login Cloudflare dan menggunakan binding D1 yang dikonfigurasi. Untuk pengembangan tanpa Cloudflare, gunakan `npm run dev` yang menjalankan backend lokal dengan SQLite.

## Database dan konfigurasi backend

- Pada pengembangan lokal, SQLite dibuat otomatis pada `server/data/museum.db`. Pada deployment Worker, tabel dan katalog awal dibuat di D1 saat Worker dijalankan.
- `PORT` mengatur port backend; nilai bawaan `4000`.
- `JWT_SECRET` menandatangani token sesi. Untuk deployment, atur secret acak yang kuat di environment server. Nilai bawaan dalam kode hanya untuk pengembangan lokal.
- Akun kurator demo hanya dibuat pada database lokal; tidak ada akun admin bawaan yang dibuka pada D1.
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
- Backend: Express, SQLite (`node:sqlite`) untuk lokal, serta Cloudflare Workers dan D1 untuk deployment.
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
