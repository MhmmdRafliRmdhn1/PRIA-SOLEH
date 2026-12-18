interface SeedProductSpec {
  slug: string;
  provinceId: string;
  provinceName: string;
  categorySlug: 'batik-tenun' | 'kriya-pusaka' | 'busana-adat' | 'kuliner' | 'musik-miniatur';
  name: string;
  description: string;
  price: number;
  stock: number;
}

const ALL_PROVINCE_CATALOG: SeedProductSpec[] = [
  // ==================== SUMATERA (10 PROVINSI) ====================
  // 1. Aceh
  {
    slug: 'aceh-songket-kerawang-gayo',
    provinceId: 'aceh',
    provinceName: 'Aceh',
    categorySlug: 'batik-tenun',
    name: 'Kain Songket & Kerawang Gayo',
    description: 'Kain tenun bermotif Kerawang Gayo dengan sulaman benang emas khas dataran tinggi Aceh (data demonstrasi).',
    price: 340000,
    stock: 12
  },
  {
    slug: 'aceh-kopi-gayo-kemasan',
    provinceId: 'aceh',
    provinceName: 'Aceh',
    categorySlug: 'kuliner',
    name: 'Kopi Arabika Gayo Kemasan Heritage 250g',
    description: 'Biji kopi arabika pilihan dari perkebunan Gayo dalam kemasan suvenir museum (data demonstrasi).',
    price: 85000,
    stock: 25
  },
  {
    slug: 'aceh-miniatur-rumoh-aceh',
    provinceId: 'aceh',
    provinceName: 'Aceh',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Rumoh Aceh Ukiran Kayu',
    description: 'Miniatur rumah panggung tradisional Aceh lengkap dengan ornamen ukir pintu dan tangga depan (data demonstrasi).',
    price: 195000,
    stock: 8
  },

  // 2. Sumatera Utara
  {
    slug: 'sumut-kain-ulos-ragidup',
    provinceId: 'sumut',
    provinceName: 'Sumatera Utara',
    categorySlug: 'batik-tenun',
    name: 'Kain Ulos Batak Ragi Hotang',
    description: 'Kain tenun tradisional Batak yang melambangkan ikatan kasih dan restu keluarga (data demonstrasi).',
    price: 280000,
    stock: 14
  },
  {
    slug: 'sumut-miniatur-rumah-bolon',
    provinceId: 'sumut',
    provinceName: 'Sumatera Utara',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Rumah Bolon Suku Batak',
    description: 'Replika rumah adat Bolon dengan atap pelana melengkung dan ornamen Gorga merah-putih-hitam (data demonstrasi).',
    price: 210000,
    stock: 9
  },
  {
    slug: 'sumut-bika-ambon-kemasan-khas',
    provinceId: 'sumut',
    provinceName: 'Sumatera Utara',
    categorySlug: 'kuliner',
    name: 'Kopi Sidikalang & Andaliman Gift Set',
    description: 'Paket kopi Sidikalang dan rempah andaliman khas Danau Toba dalam kemasan kedap udara (data demonstrasi).',
    price: 78000,
    stock: 22
  },

  // 3. Sumatera Barat
  {
    slug: 'sumbar-songket-pandai-sikek',
    provinceId: 'sumbar',
    provinceName: 'Sumatera Barat',
    categorySlug: 'batik-tenun',
    name: 'Kain Songket Minangkabau Pandai Sikek',
    description: 'Tenun tangan khas Nagari Pandai Sikek dengan benang emas motif pucuk rebung (data demonstrasi).',
    price: 450000,
    stock: 7
  },
  {
    slug: 'sumbar-miniatur-rumah-gadang',
    provinceId: 'sumbar',
    provinceName: 'Sumatera Barat',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Rumah Gadang Gonjong Emas',
    description: 'Miniatur arsitektur Minangkabau beratap gonjong dengan ukiran tradisional (data demonstrasi).',
    price: 245000,
    stock: 11
  },
  {
    slug: 'sumbar-ukiran-minangkabau',
    provinceId: 'sumbar',
    provinceName: 'Sumatera Barat',
    categorySlug: 'kriya-pusaka',
    name: 'Panel Kerajinan Ukiran Minangkabau',
    description: 'Ukiran kayu motif itik pulang patang berbalut warna emas dan merah marun (data demonstrasi).',
    price: 165000,
    stock: 10
  },

  // 4. Riau
  {
    slug: 'riau-tenun-siak-melayu',
    provinceId: 'riau',
    provinceName: 'Riau',
    categorySlug: 'batik-tenun',
    name: 'Kain Tenun Siak Sri Indrapura',
    description: 'Tenun tradisional Melayu Riau bermotif tampuk manggis dan siku keluang (data demonstrasi).',
    price: 390000,
    stock: 9
  },
  {
    slug: 'riau-tanjak-melayu-emas',
    provinceId: 'riau',
    provinceName: 'Riau',
    categorySlug: 'busana-adat',
    name: 'Tanjak Melayu Riau Songket Emas',
    description: 'Ikat kepala tradisional Melayu Riau yang dirangkai rapi dari kain tenun songket (data demonstrasi).',
    price: 135000,
    stock: 15
  },
  {
    slug: 'riau-keripik-nenas-lempuk',
    provinceId: 'riau',
    provinceName: 'Riau',
    categorySlug: 'kuliner',
    name: 'Paket Lempuk Durian & Bolu Kemojo Kering',
    description: 'Kudapan manis tradisional Melayu Bengkalis dalam kemasan kotak suvenir (data demonstrasi).',
    price: 65000,
    stock: 20
  },

  // 5. Kepulauan Riau
  {
    slug: 'kepri-batik-gonggong-tanjungpinang',
    provinceId: 'kepri',
    provinceName: 'Kepulauan Riau',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Motif Gonggong Kepri',
    description: 'Batik pesisir khas Tanjungpinang dengan motif siput laut gonggong dan gelombang selat (data demonstrasi).',
    price: 260000,
    stock: 13
  },
  {
    slug: 'kepri-miniatur-perahu-jong',
    provinceId: 'kepri',
    provinceName: 'Kepulauan Riau',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Perahu Layar Jong Melayu',
    description: 'Replika perahu layar tradisional masyarakat pesisir Kepulauan Riau (data demonstrasi).',
    price: 175000,
    stock: 10
  },
  {
    slug: 'kepri-tudung-manto-lingga',
    provinceId: 'kepri',
    provinceName: 'Kepulauan Riau',
    categorySlug: 'busana-adat',
    name: 'Selendang Tudung Manto Lingga',
    description: 'Selendang tradisional sulam kelingkan khas Kesultanan Lingga-Riau (data demonstrasi).',
    price: 310000,
    stock: 6
  },

  // 6. Jambi
  {
    slug: 'jambi-batik-angkasa-angsa-duo',
    provinceId: 'jambi',
    provinceName: 'Jambi',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Jambi Motif Angso Duo',
    description: 'Batik tulis klasik Jambi dengan motif ikonik Angso Duo dan tampuk manggis (data demonstrasi).',
    price: 295000,
    stock: 11
  },
  {
    slug: 'jambi-lacak-melayu-jambi',
    provinceId: 'jambi',
    provinceName: 'Jambi',
    categorySlug: 'busana-adat',
    name: 'Penutup Kepala Lacak Melayu Jambi',
    description: 'Aksesori busana adat pria Jambi berhias benang emas dan kain beludru (data demonstrasi).',
    price: 145000,
    stock: 12
  },
  {
    slug: 'jambi-kopi-tungkal-liberika',
    provinceId: 'jambi',
    provinceName: 'Jambi',
    categorySlug: 'kuliner',
    name: 'Kopi Liberika Kuala Tungkal 200g',
    description: 'Kopi varietas Liberika khas pesisir gambut Jambi dengan aroma nangka yang unik (data demonstrasi).',
    price: 72000,
    stock: 24
  },

  // 7. Sumatera Selatan
  {
    slug: 'sumsel-songket-lepus-palembang',
    provinceId: 'sumsel',
    provinceName: 'Sumatera Selatan',
    categorySlug: 'batik-tenun',
    name: 'Selendang Songket Lepus Palembang',
    description: 'Selendang tenun benang emas warisan Sriwijaya dari sentra kriya Tangga Buntung (data demonstrasi).',
    price: 420000,
    stock: 8
  },
  {
    slug: 'sumsel-miniatur-rumah-limas',
    provinceId: 'sumsel',
    provinceName: 'Sumatera Selatan',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Rumah Limas Palembang',
    description: 'Replika rumah tradisional berundak kekijing khas Sumatera Selatan (data demonstrasi).',
    price: 230000,
    stock: 9
  },
  {
    slug: 'sumsel-kerupuk-kemplang-panggang',
    provinceId: 'sumsel',
    provinceName: 'Sumatera Selatan',
    categorySlug: 'kuliner',
    name: 'Paket Kemplang Tunu & Sambal Terasi Khas Musi',
    description: 'Kudapan ikan tenggiri panggang khas Palembang dalam kemasan oleh-oleh (data demonstrasi).',
    price: 55000,
    stock: 28
  },

  // 8. Bengkulu
  {
    slug: 'bengkulu-kain-besurek-kaligrafi',
    provinceId: 'bengkulu',
    provinceName: 'Bengkulu',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Besurek Bengkulu',
    description: 'Batik tradisional Bengkulu yang memadukan motif kaligrafi Arab dan bunga Rafflesia (data demonstrasi).',
    price: 270000,
    stock: 13
  },
  {
    slug: 'bengkulu-miniatur-alat-musik-dol',
    provinceId: 'bengkulu',
    provinceName: 'Bengkulu',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Bedug Dol Bengkulu',
    description: 'Miniatur alat musik perkusi tradisional Dol yang dimainkan pada Festival Tabot (data demonstrasi).',
    price: 120000,
    stock: 15
  },
  {
    slug: 'bengkulu-lempuk-jeruk-kalamansi',
    provinceId: 'bengkulu',
    provinceName: 'Bengkulu',
    categorySlug: 'kuliner',
    name: 'Sirup Jeruk Kalamansi & Bay Tat Kering',
    description: 'Minuman segar jeruk kalamansi khas Bengkulu beserta kue tradisional kemasan (data demonstrasi).',
    price: 68000,
    stock: 21
  },

  // 9. Lampung
  {
    slug: 'lampung-kain-tapis-sulam-emas',
    provinceId: 'lampung',
    provinceName: 'Lampung',
    categorySlug: 'batik-tenun',
    name: 'Kain Tapis Lampung Sulam Benang Emas',
    description: 'Kain tenun ikat pakan yang disulam benang emas bermotif kapal dan pucuk rebung (data demonstrasi).',
    price: 460000,
    stock: 7
  },
  {
    slug: 'lampung-miniatur-siger-lampung',
    provinceId: 'lampung',
    provinceName: 'Lampung',
    categorySlug: 'busana-adat',
    name: 'Aksesori Miniatur Mahkota Siger Lampung',
    description: 'Ornamen meja dan bros berbentuk mahkota Siger Lampung berlapis warna emas (data demonstrasi).',
    price: 150000,
    stock: 14
  },
  {
    slug: 'lampung-kopi-robusta-liwa',
    provinceId: 'lampung',
    provinceName: 'Lampung',
    categorySlug: 'kuliner',
    name: 'Kopi Robusta Lampung Barat 250g',
    description: 'Kopi robusta petik merah dari dataran tinggi Liwa dengan cita rasa cokelat pekat (data demonstrasi).',
    price: 62000,
    stock: 26
  },

  // 10. Kepulauan Bangka Belitung
  {
    slug: 'babel-kain-cual-mentok',
    provinceId: 'babel',
    provinceName: 'Kepulauan Bangka Belitung',
    categorySlug: 'batik-tenun',
    name: 'Kain Tenun Cual Bangka Belitung',
    description: 'Kain tenun ikat tradisional berhias benang emas khas Mentok, Bangka (data demonstrasi).',
    price: 380000,
    stock: 8
  },
  {
    slug: 'babel-kerajinan-pewter-timah',
    provinceId: 'babel',
    provinceName: 'Kepulauan Bangka Belitung',
    categorySlug: 'kriya-pusaka',
    name: 'Suvenir Kriya Timah Pewter Bangka',
    description: 'Plakat dan miniatur kapal timah khas pengrajin logam Bangka Belitung (data demonstrasi).',
    price: 185000,
    stock: 11
  },
  {
    slug: 'babel-lada-putih-muntok',
    provinceId: 'babel',
    provinceName: 'Kepulauan Bangka Belitung',
    categorySlug: 'kuliner',
    name: 'Lada Putih Muntok Kemasan Eksklusif',
    description: 'Rempah lada putih Indikasi Geografis Muntok dalam botol kaca suvenir (data demonstrasi).',
    price: 75000,
    stock: 24
  },

  // ==================== JAWA (6 PROVINSI) ====================
  // 11. Banten
  {
    slug: 'banten-batik-baduy-kanekes',
    provinceId: 'banten',
    provinceName: 'Banten',
    categorySlug: 'batik-tenun',
    name: 'Kain Tenun & Batik Suku Baduy',
    description: 'Kain tenun ikat tangan khas masyarakat Kanekes, Lebak dengan warna nila dan hitam alami (data demonstrasi).',
    price: 290000,
    stock: 10
  },
  {
    slug: 'banten-tas-koja-kulit-teureup',
    provinceId: 'banten',
    provinceName: 'Banten',
    categorySlug: 'kriya-pusaka',
    name: 'Tas Koja Anyaman Kulit Kayu Baduy',
    description: 'Tas selempang tradisional anyaman serat kulit pohon teureup yang kuat dan ramah lingkungan (data demonstrasi).',
    price: 95000,
    stock: 18
  },
  {
    slug: 'banten-gula-aren-gipang',
    provinceId: 'banten',
    provinceName: 'Banten',
    categorySlug: 'kuliner',
    name: 'Gipang Ketan & Gula Aren Lebak Gift Box',
    description: 'Kue gipang renyah berbalut gula aren organik khas Banten (data demonstrasi).',
    price: 48000,
    stock: 27
  },

  // 12. DKI Jakarta
  {
    slug: 'dki-batik-betawi-ondel',
    provinceId: 'dki',
    provinceName: 'DKI Jakarta',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Betawi Motif Ondel-Ondel',
    description: 'Batik pesisir Jakarta berwarna cerah dengan motif ikon budaya Betawi (data demonstrasi).',
    price: 265000,
    stock: 14
  },
  {
    slug: 'dki-miniatur-sepasang-ondel',
    provinceId: 'dki',
    provinceName: 'DKI Jakarta',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Sepasang Ondel-Ondel Betawi',
    description: 'Kerajinan tangan boneka Ondel-Ondel meja lengkap dengan kembang kelapa (data demonstrasi).',
    price: 115000,
    stock: 16
  },
  {
    slug: 'dki-bir-pletok-betawi',
    provinceId: 'dki',
    provinceName: 'DKI Jakarta',
    categorySlug: 'kuliner',
    name: 'Bir Pletok Rempah Betawi (Non-Alkohol)',
    description: 'Minuman tradisional jahe, kayu secang, dan serai khas Betawi dalam botol kaca (data demonstrasi).',
    price: 45000,
    stock: 30
  },

  // 13. Jawa Barat
  {
    slug: 'jabar-batik-megamendung-cirebon',
    provinceId: 'jabar',
    provinceName: 'Jawa Barat',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Mega Mendung Cirebon',
    description: 'Batik ikonik Cirebon bermotif awan bergradasi biru dan emas (data demonstrasi).',
    price: 315000,
    stock: 12
  },
  {
    slug: 'jabar-angklung-bambu-saung',
    provinceId: 'jabar',
    provinceName: 'Jawa Barat',
    categorySlug: 'musik-miniatur',
    name: 'Angklung Bambu Hitam Handcrafted',
    description: 'Alat musik bambu Sunda yang diakui UNESCO sebagai Warisan Budaya Takbenda (data demonstrasi).',
    price: 140000,
    stock: 15
  },
  {
    slug: 'jabar-topeng-klana-cirebon',
    provinceId: 'jabar',
    provinceName: 'Jawa Barat',
    categorySlug: 'kriya-pusaka',
    name: 'Ukiran Topeng Klana Cirebon',
    description: 'Topeng kayu ukir tangan khas Cirebon dengan detail mahkota keemasan (data demonstrasi).',
    price: 225000,
    stock: 8
  },

  // 14. Jawa Tengah
  {
    slug: 'jateng-batik-tulis-solo',
    provinceId: 'jateng',
    provinceName: 'Jawa Tengah',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Solo Motif Sidomukti',
    description: 'Batik klasik Surakarta bermotif Sidomukti dengan warna sogan hangat (data demonstrasi).',
    price: 375000,
    stock: 10
  },
  {
    slug: 'jateng-miniatur-candi-borobudur',
    provinceId: 'jateng',
    provinceName: 'Jawa Tengah',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Candi Borobudur Batu Andesit',
    description: 'Replika detail Candi Borobudur hasil pahatan pengrajin Magelang (data demonstrasi).',
    price: 215000,
    stock: 11
  },
  {
    slug: 'jateng-wayang-kulit-rama-shinta',
    provinceId: 'jateng',
    provinceName: 'Jawa Tengah',
    categorySlug: 'kriya-pusaka',
    name: 'Wayang Kulit Kerajinan Tatah Halus',
    description: 'Figur wayang kulit tradisional dengan gagang tanduk dan sunggingan emas (data demonstrasi).',
    price: 320000,
    stock: 7
  },

  // 15. DI Yogyakarta
  {
    slug: 'diy-batik-parang-kusumo',
    provinceId: 'diy',
    provinceName: 'DI Yogyakarta',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Tulis Parang Kusumo Jogja',
    description: 'Batik tulis halus Giriloyo bermotif Parang Kusumo berfilosofi keteguhan hati (data demonstrasi).',
    price: 440000,
    stock: 9
  },
  {
    slug: 'diy-kerajinan-perak-kotagede',
    provinceId: 'diy',
    provinceName: 'DI Yogyakarta',
    categorySlug: 'kriya-pusaka',
    name: 'Bros Filigree Perak Kotagede',
    description: 'Kerajinan perak berukir halus khas sentra pengrajin Kotagede, Yogyakarta (data demonstrasi).',
    price: 180000,
    stock: 12
  },
  {
    slug: 'diy-wedang-uwuh-imogiri',
    provinceId: 'diy',
    provinceName: 'DI Yogyakarta',
    categorySlug: 'kuliner',
    name: 'Paket Wedang Uwuh Rempah Imogiri (Isi 10)',
    description: 'Minuman rempah tradisional secang, jahe, cengkeh, dan kayu manis khas Yogyakarta (data demonstrasi).',
    price: 42000,
    stock: 30
  },

  // 16. Jawa Timur
  {
    slug: 'jatim-batik-gentongan-madura',
    provinceId: 'jatim',
    provinceName: 'Jawa Timur',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Gentongan Madura',
    description: 'Batik pesisir Madura yang direndam dalam gentong tanah liat untuk warna tahan lama (data demonstrasi).',
    price: 395000,
    stock: 8
  },
  {
    slug: 'jatim-miniatur-topeng-reog',
    provinceId: 'jatim',
    provinceName: 'Jawa Timur',
    categorySlug: 'kriya-pusaka',
    name: 'Miniatur Dadak Merak Reog Ponorogo',
    description: 'Suvenir ukiran kayu topeng Singo Barong Ponorogo untuk pajangan meja (data demonstrasi).',
    price: 250000,
    stock: 9
  },
  {
    slug: 'jatim-topeng-malangan-panji',
    provinceId: 'jatim',
    provinceName: 'Jawa Timur',
    categorySlug: 'busana-adat',
    name: 'Topeng Panji Asmorobangun Malang',
    description: 'Topeng kayu tradisional Malangan yang melambangkan karakter kesatria luhur (data demonstrasi).',
    price: 170000,
    stock: 13
  },

  // ==================== KALIMANTAN (5 PROVINSI) ====================
  // 17. Kalimantan Barat
  {
    slug: 'kalbar-tenun-ikat-sintang',
    provinceId: 'kalbar',
    provinceName: 'Kalimantan Barat',
    categorySlug: 'batik-tenun',
    name: 'Kain Tenun Ikat Dayak Sintang',
    description: 'Kain tenun ikat tradisional pewarna alam khas pedalaman Kalimantan Barat (data demonstrasi).',
    price: 360000,
    stock: 8
  },
  {
    slug: 'kalbar-perisai-talawang-ukir',
    provinceId: 'kalbar',
    provinceName: 'Kalimantan Barat',
    categorySlug: 'kriya-pusaka',
    name: 'Miniatur Perisai Talawang Ukir Dayak',
    description: 'Hiasan dinding kayu ulin bermotif enggang dan kamang khas Dayak Kalbar (data demonstrasi).',
    price: 185000,
    stock: 11
  },
  {
    slug: 'kalbar-amplang-tenggiri-pontianak',
    provinceId: 'kalbar',
    provinceName: 'Kalimantan Barat',
    categorySlug: 'kuliner',
    name: 'Lidah Buaya & Amplang Pontianak Gift Pack',
    description: 'Paket oleh-oleh khas Khatulistiwa dalam kemasan rapi siap kirim (data demonstrasi).',
    price: 58000,
    stock: 25
  },

  // 18. Kalimantan Tengah
  {
    slug: 'kalteng-batik-benang-bintik',
    provinceId: 'kalteng',
    provinceName: 'Kalimantan Tengah',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Benang Bintik Dayak Ngaju',
    description: 'Batik khas Kalimantan Tengah bermotif Batang Garing (pohon kehidupan) (data demonstrasi).',
    price: 295000,
    stock: 12
  },
  {
    slug: 'kalteng-tas-rotan-anyam-kalimantan',
    provinceId: 'kalteng',
    provinceName: 'Kalimantan Tengah',
    categorySlug: 'kriya-pusaka',
    name: 'Tas Anyaman Rotan Motif Dayak Ngaju',
    description: 'Tas kerajinan rotan tangan khas pengrajin Palangka Raya yang awet dan artistik (data demonstrasi).',
    price: 175000,
    stock: 14
  },
  {
    slug: 'kalteng-miniatur-rumah-betang',
    provinceId: 'kalteng',
    provinceName: 'Kalimantan Tengah',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Rumah Betang Panjang',
    description: 'Replika rumah panjang tradisional suku Dayak simbol hidup rukun bersama (data demonstrasi).',
    price: 240000,
    stock: 7
  },

  // 19. Kalimantan Selatan
  {
    slug: 'kalsel-kain-sasirangan-banjar',
    provinceId: 'kalsel',
    provinceName: 'Kalimantan Selatan',
    categorySlug: 'batik-tenun',
    name: 'Kain Sasirangan Khas Banjar',
    description: 'Kain celup ikat tradisional masyarakat Banjar dengan motif gigi haruan dan kulat karikit (data demonstrasi).',
    price: 255000,
    stock: 15
  },
  {
    slug: 'kalsel-miniatur-jukung-pasar-terapung',
    provinceId: 'kalsel',
    provinceName: 'Kalimantan Selatan',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Perahu Jukung Pasar Terapung',
    description: 'Kerajinan kayu berbentuk perahu tradisional Sungai Barito dan Martapura (data demonstrasi).',
    price: 130000,
    stock: 16
  },
  {
    slug: 'kalsel-bumbu-soto-banjar-asli',
    provinceId: 'kalsel',
    provinceName: 'Kalimantan Selatan',
    categorySlug: 'kuliner',
    name: 'Racikan Rempah Soto Banjar & Wadai Kering',
    description: 'Paket rempah kayu manis, kapulaga, dan bunga lawang khas Kalimantan Selatan (data demonstrasi).',
    price: 49000,
    stock: 28
  },

  // 20. Kalimantan Timur
  {
    slug: 'kaltim-tenun-ulap-doyo-kutai',
    provinceId: 'kaltim',
    provinceName: 'Kalimantan Timur',
    categorySlug: 'batik-tenun',
    name: 'Kain Tenun Ulap Doyo Benuaq',
    description: 'Tenun tradisional dari serat daun doyo khas suku Dayak Benuaq Kutai Barat (data demonstrasi).',
    price: 385000,
    stock: 8
  },
  {
    slug: 'kaltim-miniatur-rumah-lamin',
    provinceId: 'kaltim',
    provinceName: 'Kalimantan Timur',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Rumah Adat Lamin Kaltim',
    description: 'Replika Rumah Lamin berornamen ukiran burung enggang dan naga Dayak (data demonstrasi).',
    price: 245000,
    stock: 9
  },
  {
    slug: 'kaltim-kerajinan-rotan-samarinda',
    provinceId: 'kaltim',
    provinceName: 'Kalimantan Timur',
    categorySlug: 'kriya-pusaka',
    name: 'Kerajinan Topi & Keranjang Rotan Dayak',
    description: 'Anyaman rotan halus khas Kalimantan Timur berhias manik-manik tradisional (data demonstrasi).',
    price: 125000,
    stock: 16
  },

  // 21. Kalimantan Utara
  {
    slug: 'kaltara-batik-tidung-tarakan',
    provinceId: 'kaltara',
    provinceName: 'Kalimantan Utara',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Tidung Kalimantan Utara',
    description: 'Batik pesisir Tarakan bermotif anggrek hitam dan perahu biduk bebandung (data demonstrasi).',
    price: 275000,
    stock: 11
  },
  {
    slug: 'kaltara-anyaman-bambu-krayan',
    provinceId: 'kaltara',
    provinceName: 'Kalimantan Utara',
    categorySlug: 'kriya-pusaka',
    name: 'Tas Anyaman Bambu Krayan Dayak Lundayeh',
    description: 'Tas punggung tradisional anyaman tangan khas dataran tinggi Krayan (data demonstrasi).',
    price: 155000,
    stock: 12
  },
  {
    slug: 'kaltara-garam-gunung-beras-adan',
    provinceId: 'kaltara',
    provinceName: 'Kalimantan Utara',
    categorySlug: 'kuliner',
    name: 'Beras Adan Krayan Organik 1kg',
    description: 'Beras pulen aromatik legendaris dari dataran tinggi perbatasan Kalimantan Utara (data demonstrasi).',
    price: 78000,
    stock: 20
  },

  // ==================== SULAWESI (6 PROVINSI) ====================
  // 22. Sulawesi Utara
  {
    slug: 'sulut-kain-kofo-sangihe',
    provinceId: 'sulut',
    provinceName: 'Sulawesi Utara',
    categorySlug: 'batik-tenun',
    name: 'Kain Tenun Kofo Serat Pisang Sangihe',
    description: 'Kain tradisional unik dari serat batang pisang abaka khas Kepulauan Sangihe (data demonstrasi).',
    price: 330000,
    stock: 7
  },
  {
    slug: 'sulut-miniatur-alat-musik-kolintang',
    provinceId: 'sulut',
    provinceName: 'Sulawesi Utara',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Kolintang Kayu Minahasa',
    description: 'Replika instrumen perkusi kayu Minahasa yang tersusun harmonis di atas dudukan ukir (data demonstrasi).',
    price: 190000,
    stock: 10
  },
  {
    slug: 'sulut-sambal-roa-klappertaart',
    provinceId: 'sulut',
    provinceName: 'Sulawesi Utara',
    categorySlug: 'kuliner',
    name: 'Sambal Ikan Roa Asap Manado (Botol Kaca)',
    description: 'Sambal ikan roa asap khas Sulawesi Utara dalam kemasan botol higienis (data demonstrasi).',
    price: 65000,
    stock: 26
  },

  // 23. Gorontalo
  {
    slug: 'gorontalo-kain-sulam-karawo',
    provinceId: 'gorontalo',
    provinceName: 'Gorontalo',
    categorySlug: 'batik-tenun',
    name: 'Kain & Selendang Sulam Karawo Gorontalo',
    description: 'Kain sulam ikat tangan khas Gorontalo yang dikerjakan dengan teknik mencabut dan menyulam benang (data demonstrasi).',
    price: 310000,
    stock: 10
  },
  {
    slug: 'gorontalo-kopiah-keranjang-upia-karanji',
    provinceId: 'gorontalo',
    provinceName: 'Gorontalo',
    categorySlug: 'busana-adat',
    name: 'Peci Anyaman Upia Karanji Gorontalo',
    description: 'Kopiah tradisional anyaman serat rotan mintu yang sejuk dan ringan dipakai (data demonstrasi).',
    price: 110000,
    stock: 18
  },
  {
    slug: 'gorontalo-kue-pia-saronde',
    provinceId: 'gorontalo',
    provinceName: 'Gorontalo',
    categorySlug: 'kuliner',
    name: 'Kopi Pinogu & Pia Saronde Gorontalo',
    description: 'Paket kopi organik Pinogu dan kue tradisional Gorontalo (data demonstrasi).',
    price: 70000,
    stock: 22
  },

  // 24. Sulawesi Tengah
  {
    slug: 'sulteng-kain-tenun-donggala',
    provinceId: 'sulteng',
    provinceName: 'Sulawesi Tengah',
    categorySlug: 'batik-tenun',
    name: 'Sarung Tenun Ikat Donggala',
    description: 'Kain tenun sutra bermotif Bomba dan Subi khas pesisir Teluk Palu (data demonstrasi).',
    price: 345000,
    stock: 9
  },
  {
    slug: 'sulteng-kain-kulit-kayu-bada',
    provinceId: 'sulteng',
    provinceName: 'Sulawesi Tengah',
    categorySlug: 'kriya-pusaka',
    name: 'Hiasan Lukis Kulit Kayu Lembah Bada',
    description: 'Karya seni tradisional dari kulit pohon beringin yang dipukul tipis dan dilukis motif megalitik (data demonstrasi).',
    price: 165000,
    stock: 11
  },
  {
    slug: 'sulteng-bawang-goreng-palu',
    provinceId: 'sulteng',
    provinceName: 'Sulawesi Tengah',
    categorySlug: 'kuliner',
    name: 'Bawang Goreng Renyah Khas Lembah Palu',
    description: 'Bawang merah varietas unik Palu yang digoreng renyah dalam toples kemasan suvenir (data demonstrasi).',
    price: 55000,
    stock: 30
  },

  // 25. Sulawesi Barat
  {
    slug: 'sulbar-sarung-sutra-mandar',
    provinceId: 'sulbar',
    provinceName: 'Sulawesi Barat',
    categorySlug: 'batik-tenun',
    name: 'Lipaq Saqbe (Sarung Sutra Mandar)',
    description: 'Kain tenun sutra khas Mandar dengan warna kontras cerah dan motif geometris elegan (data demonstrasi).',
    price: 390000,
    stock: 8
  },
  {
    slug: 'sulbar-miniatur-perahu-sandeq',
    provinceId: 'sulbar',
    provinceName: 'Sulawesi Barat',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Perahu Sandeq Layar Segitiga',
    description: 'Replika perahu layar tercepat di Nusantara milik pelaut ulung Mandar (data demonstrasi).',
    price: 205000,
    stock: 10
  },
  {
    slug: 'sulbar-kopi-mamasa-arabika',
    provinceId: 'sulbar',
    provinceName: 'Sulawesi Barat',
    categorySlug: 'kuliner',
    name: 'Kopi Arabika Pegunungan Mamasa 250g',
    description: 'Kopi arabika dataran tinggi Mamasa beraroma rempah dan karamel lembut (data demonstrasi).',
    price: 76000,
    stock: 21
  },

  // 26. Sulawesi Selatan
  {
    slug: 'sulsel-kain-sutra-bugis-sengkang',
    provinceId: 'sulsel',
    provinceName: 'Sulawesi Selatan',
    categorySlug: 'batik-tenun',
    name: 'Kain Sutra Bugis Tenun Sengkang',
    description: 'Kain tenun sutra asli Kabupaten Wajo bermotif Balo Tettong (data demonstrasi).',
    price: 410000,
    stock: 9
  },
  {
    slug: 'sulsel-kerajinan-ukiran-toraja',
    provinceId: 'sulsel',
    provinceName: 'Sulawesi Selatan',
    categorySlug: 'kriya-pusaka',
    name: 'Panel Ukiran Pa’ssura Tana Toraja',
    description: 'Kriya ukiran kayu khas Toraja dengan empat warna sakral dan motif kepala kerbau (data demonstrasi).',
    price: 235000,
    stock: 10
  },
  {
    slug: 'sulsel-miniatur-tongkonan-pinisi',
    provinceId: 'sulsel',
    provinceName: 'Sulawesi Selatan',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Rumah Adat Tongkonan Toraja',
    description: 'Miniatur rumah adat Tongkonan beratap melengkung dengan detail tiang ukir (data demonstrasi).',
    price: 225000,
    stock: 11
  },

  // 27. Sulawesi Tenggara
  {
    slug: 'sultra-tenun-buton-baubau',
    provinceId: 'sultra',
    provinceName: 'Sulawesi Tenggara',
    categorySlug: 'batik-tenun',
    name: 'Kain Tenun Kesultanan Buton',
    description: 'Tenun tradisional khas Baubau, Pulau Buton dengan motif geometris benang perak dan emas (data demonstrasi).',
    price: 350000,
    stock: 9
  },
  {
    slug: 'sultra-kerajinan-perak-kendari',
    provinceId: 'sultra',
    provinceName: 'Sulawesi Tenggara',
    categorySlug: 'kriya-pusaka',
    name: 'Kerajinan Perak Halus Kendari (Liontin)',
    description: 'Karya pengrajin perak Kendari dengan teknik filigri yang rumit dan elegan (data demonstrasi).',
    price: 195000,
    stock: 12
  },
  {
    slug: 'sultra-kacang-mete-wonogiri-buton',
    provinceId: 'sultra',
    provinceName: 'Sulawesi Tenggara',
    categorySlug: 'kuliner',
    name: 'Kacang Mete Panggang Khas Muna & Buton',
    description: 'Kacang mete pilihan dari Pulau Muna dipanggang gurih dengan garam laut (data demonstrasi).',
    price: 88000,
    stock: 25
  },

  // ==================== PAPUA (6 PROVINSI) ====================
  // 28. Papua
  {
    slug: 'papua-tas-noken-serat-alam',
    provinceId: 'papua',
    provinceName: 'Papua',
    categorySlug: 'kriya-pusaka',
    name: 'Tas Noken Rajut Serat Kulit Kayu',
    description: 'Tas tradisional Papua yang diakui UNESCO sebagai Warisan Budaya Takbenda Dunia (data demonstrasi).',
    price: 185000,
    stock: 14
  },
  {
    slug: 'papua-lukisan-kulit-kayu-sentani',
    provinceId: 'papua',
    provinceName: 'Papua',
    categorySlug: 'kriya-pusaka',
    name: 'Lukisan Kulit Kayu Danau Sentani',
    description: 'Karya seni tradisional di atas kulit kayu khombow bermotif spiral dan biota danau (data demonstrasi).',
    price: 220000,
    stock: 8
  },
  {
    slug: 'papua-miniatur-tifa-sentani',
    provinceId: 'papua',
    provinceName: 'Papua',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Alat Musik Tifa Ukir Papua',
    description: 'Replika alat musik pukul tradisional Tifa dari kayu besi berukir motif Sentani (data demonstrasi).',
    price: 160000,
    stock: 12
  },

  // 29. Papua Barat
  {
    slug: 'papbar-batik-papua-cendrawasih',
    provinceId: 'papbar',
    provinceName: 'Papua Barat',
    categorySlug: 'batik-tenun',
    name: 'Kain Batik Papua Barat Motif Cenderawasih',
    description: 'Kain batik modern Papua Barat bermotif burung Cenderawasih dan ukiran Manokwari (data demonstrasi).',
    price: 275000,
    stock: 13
  },
  {
    slug: 'papbar-anyaman-tikar-pandan-arfak',
    provinceId: 'papbar',
    provinceName: 'Papua Barat',
    categorySlug: 'kriya-pusaka',
    name: 'Aksesori Gelang & Kalung Kerang Pegunungan Arfak',
    description: 'Kerajinan tangan aksesori etnik khas masyarakat Arfak, Manokwari (data demonstrasi).',
    price: 65000,
    stock: 20
  },
  {
    slug: 'papbar-buah-merah-pala-fakfak',
    provinceId: 'papbar',
    provinceName: 'Papua Barat',
    categorySlug: 'kuliner',
    name: 'Manisan Pala Fakfak & Sari Buah Merah',
    description: 'Olahan buah pala endemik Fakfak dalam kemasan botol oleh-oleh (data demonstrasi).',
    price: 75000,
    stock: 18
  },

  // 30. Papua Barat Daya
  {
    slug: 'papbardaya-tenun-kain-timor-sorong',
    provinceId: 'papbardaya',
    provinceName: 'Papua Barat Daya',
    categorySlug: 'batik-tenun',
    name: 'Kain Adat Tenun Moi & Raja Ampat',
    description: 'Kain tradisional bermotif karang dan penyu laut khas kepulauan Raja Ampat (data demonstrasi).',
    price: 310000,
    stock: 9
  },
  {
    slug: 'papbardaya-ukiran-karst-raja-ampat',
    provinceId: 'papbardaya',
    provinceName: 'Papua Barat Daya',
    categorySlug: 'kriya-pusaka',
    name: 'Kerajinan Ukiran Kayu Bahari Sorong',
    description: 'Pahatan kayu bermotif pari manta dan biota laut Segitiga Terumbu Karang (data demonstrasi).',
    price: 150000,
    stock: 12
  },
  {
    slug: 'papbardaya-abon-ikan-tuna-sorong',
    provinceId: 'papbardaya',
    provinceName: 'Papua Barat Daya',
    categorySlug: 'kuliner',
    name: 'Abon Ikan Tuna & Rumput Laut Sorong',
    description: 'Olahan laut khas Papua Barat Daya dalam kemasan praktis (data demonstrasi).',
    price: 58000,
    stock: 24
  },

  // 31. Papua Selatan
  {
    slug: 'papsel-ukiran-patung-asmat',
    provinceId: 'papsel',
    provinceName: 'Papua Selatan',
    categorySlug: 'kriya-pusaka',
    name: 'Miniatur Patung Ukir Suku Asmat',
    description: 'Pahatan kayu khas suku Asmat yang melambangkan penghormatan terhadap leluhur (data demonstrasi).',
    price: 295000,
    stock: 7
  },
  {
    slug: 'papsel-tas-noken-anyam-marind',
    provinceId: 'papsel',
    provinceName: 'Papua Selatan',
    categorySlug: 'busana-adat',
    name: 'Noken & Ikat Kepala Hias Suku Marind',
    description: 'Kerajinan anyaman tradisional masyarakat Marind Anim di Merauke (data demonstrasi).',
    price: 140000,
    stock: 13
  },
  {
    slug: 'papsel-tepung-sagu-merauke',
    provinceId: 'papsel',
    provinceName: 'Papua Selatan',
    categorySlug: 'kuliner',
    name: 'Kue Bagea & Sagu Mutiara Merauke',
    description: 'Kue kering renyah berbahan dasar sagu asli Papua Selatan (data demonstrasi).',
    price: 45000,
    stock: 28
  },

  // 32. Papua Tengah
  {
    slug: 'paptengah-noken-anggrek-nabire',
    provinceId: 'paptengah',
    provinceName: 'Papua Tengah',
    categorySlug: 'kriya-pusaka',
    name: 'Tas Noken Serat Anggrek Hutan',
    description: 'Noken istimewa berbahan serat kulit batang anggrek kuning khas pengrajin dataran tinggi (data demonstrasi).',
    price: 350000,
    stock: 6
  },
  {
    slug: 'paptengah-gelang-akar-bahar-nabire',
    provinceId: 'paptengah',
    provinceName: 'Papua Tengah',
    categorySlug: 'busana-adat',
    name: 'Aksesori Kalung Manik & Serat Nabire',
    description: 'Aksesori etnik tradisional Papua Tengah yang dirangkai manual dengan bahan alami (data demonstrasi).',
    price: 85000,
    stock: 18
  },
  {
    slug: 'paptengah-kopi-moanemani-dogiyai',
    provinceId: 'paptengah',
    provinceName: 'Papua Tengah',
    categorySlug: 'kuliner',
    name: 'Kopi Arabika Moanemani Pegunungan Tengah',
    description: 'Kopi arabika organik yang tumbuh di ketinggian 1.600 mdpl di Papua Tengah (data demonstrasi).',
    price: 92000,
    stock: 19
  },

  // 33. Papua Pegunungan
  {
    slug: 'pappeg-miniatur-honai-lembah-baliem',
    provinceId: 'pappeg',
    provinceName: 'Papua Pegunungan',
    categorySlug: 'musik-miniatur',
    name: 'Miniatur Rumah Adat Honai Lembah Baliem',
    description: 'Replika rumah tradisional Honai beratap jerami bundar khas suku Dani Wamena (data demonstrasi).',
    price: 175000,
    stock: 11
  },
  {
    slug: 'pappeg-noken-rajut-wamena',
    provinceId: 'pappeg',
    provinceName: 'Papua Pegunungan',
    categorySlug: 'kriya-pusaka',
    name: 'Noken Rajut Warna Alam Lembah Baliem',
    description: 'Tas noken rajut tangan khas mama-mama pengrajin Wamena dengan pewarna kunyit dan daun (data demonstrasi).',
    price: 195000,
    stock: 12
  },
  {
    slug: 'pappeg-kopi-arabika-wamena',
    provinceId: 'pappeg',
    provinceName: 'Papua Pegunungan',
    categorySlug: 'kuliner',
    name: 'Kopi Arabika Baliem Wamena 250g',
    description: 'Kopi arabika organik dataran tinggi Lembah Baliem dengan keasaman buah yang cerah (data demonstrasi).',
    price: 95000,
    stock: 22
  }
];

export async function seedAllProvincesCatalog(db: typeof import('./db.js').db): Promise<void> {
  // Pastikan seller resmi demo tersedia
  let officialSeller = await db
    .prepare("SELECT id FROM sellers WHERE name = 'CultureVerse Official (Demo)'")
    .get() as { id: number } | undefined;

  if (!officialSeller) {
    const r = await db
      .prepare('INSERT INTO sellers (name, description, location) VALUES (?, ?, ?)')
      .run(
        'CultureVerse Official (Demo)',
        'Katalog produk demonstrasi budaya dan UMKM seluruh provinsi Indonesia.',
        'Nusantara, Indonesia'
      );
    officialSeller = { id: Number(r.lastInsertRowid) };
  }

  const cats = await db.prepare('SELECT id, slug FROM categories').all() as Array<{ id: number; slug: string }>;
  const catBySlug = new Map(cats.map((c) => [c.slug, c.id]));

  const insertProduct = await db.prepare(`
    INSERT INTO products (
      seller_id, category_id, slug, name, description, price, stock,
      source_type, shopee_url, image_url, region, province_id, is_active
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, 'internal', NULL, ?, ?, ?, 1)
    ON CONFLICT(slug) DO NOTHING
  `);

  const insertImage = await db.prepare(`
    INSERT INTO product_images (product_id, image_url, is_primary)
    SELECT ?, ?, 1
    WHERE NOT EXISTS (SELECT 1 FROM product_images WHERE product_id = ?)
  `);

  const findBySlug = await db.prepare('SELECT id FROM products WHERE slug = ?');

  for (const item of ALL_PROVINCE_CATALOG) {
    const categoryId = await catBySlug.get(item.categorySlug) ?? 1;
    const imageUrl = `/api/marketplace/artwork/${item.slug}.svg`;

    await insertProduct.run(
      officialSeller.id,
      categoryId,
      item.slug,
      item.name,
      item.description,
      item.price,
      item.stock,
      imageUrl,
      item.provinceName,
      item.provinceId
    );

    const row = await findBySlug.get(item.slug) as { id: number } | undefined;
    if (row) {
      await insertImage.run(row.id, imageUrl, row.id);
    }
  }
}
