export type GalleryCategoryId =
  | 'borobudur'
  | 'rumah-gadang'
  | 'traditional-dance'
  | 'tongkonan'
  | 'batik'
  | 'raja-ampat'
  | 'wayang'
  | 'traditional-attire';

export interface HeritageGalleryItem {
  id: GalleryCategoryId;
  category: string;
  title: string;
  origin: string;
  history: string;
  culturalValue: string;
  uniqueness: string;
  /** Indeks celah antar pilar (k = 0..29) di Architecture.tsx; simetris kiri & kanan. */
  bayIndex: number;
  side: 'left' | 'right';
}

export const HERITAGE_GALLERY_ITEMS: HeritageGalleryItem[] = [
  // Sisi Kanan (celah pilar k = 2, 3, 4, 5)
  {
    id: 'borobudur',
    category: 'Borobudur Temple',
    title: 'Candi Borobudur',
    origin: 'Magelang, Jawa Tengah',
    history:
      'Dibangun pada abad ke-8 dan ke-9 Masehi oleh Dinasti Syailendra, Candi Borobudur merupakan monumen Buddha terbesar di dunia yang tersusun dari jutaan balok batu andesit vulkanik tanpa perekat.',
    culturalValue:
      'Mencerminkan perjalanan spiritual manusia melalui tiga tingkatan kosmologi (Kamadhatu, Rupadhatu, Arupadhatu) menuju pencerahan dan harmoni semesta.',
    uniqueness:
      'Memiliki 2.672 panel relief naratif dan 504 arca Buddha serta 72 stupa berlubang yang melingkari stupa induk di puncak.',
    bayIndex: 2,
    side: 'right'
  },
  {
    id: 'rumah-gadang',
    category: 'Rumah Gadang',
    title: 'Arsitektur Tradisional Minangkabau',
    origin: 'Sumatera Barat',
    history:
      'Rumah adat masyarakat Minangkabau yang diwariskan melalui garis keturunan ibu (matrilineal) dan menjadi pusat kehidupan keluarga besar serta musyawarah adat.',
    culturalValue:
      'Melambangkan martabat kaum, musyawarah mufakat, serta penghormatan terhadap peran perempuan sebagai penjaga harta pusaka tinggi.',
    uniqueness:
      'Atap bergonjong menjulang menyerupai tanduk kerbau dengan struktur pasak kayu tahan gempa dan ukiran flora berwarna emas-merah-hitam.',
    bayIndex: 3,
    side: 'right'
  },
  {
    id: 'traditional-dance',
    category: 'Traditional Dance',
    title: 'Tari Saman Gayo',
    origin: 'Gayo Lues, Aceh',
    history:
      'Dikembangkan sejak abad ke-14 oleh Syekh Saman sebagai media dakwah Islam dan perayaan hari besar adat, kini diakui UNESCO sebagai Warisan Budaya Takbenda yang Memerlukan Perlindungan Mendesak.',
    culturalValue:
      'Menunjukkan kekompakan, persaudaraan, disiplin, dan kepemimpinan kolektif karena seluruh penari bergerak serempak tanpa iringan alat musik.',
    uniqueness:
      'Mengandalkan tepukan dada, tangan, dan perubahan tempo sangat cepat yang diiringi lantunan syair berbahasa Gayo.',
    bayIndex: 4,
    side: 'right'
  },
  {
    id: 'tongkonan',
    category: 'Tongkonan House',
    title: 'Rumah Adat Tongkonan Toraja',
    origin: 'Tana Toraja, Sulawesi Selatan',
    history:
      'Berasal dari kata "tongkon" yang berarti duduk bersama, Tongkonan telah menjadi pusat ikatan kekerabatan, upacara adat Rambu Solo, dan identitas leluhur suku Toraja selama berabad-abad.',
    culturalValue:
      'Simbol persatuan keluarga besar, penghormatan kepada leluhur, serta keseimbangan hubungan antara manusia, alam, dan Sang Pencipta.',
    uniqueness:
      'Atap melengkung menyerupai perahu yang selalu menghadap ke utara dengan ukiran Pa’ssura empat warna sakral dan tanduk kerbau di tiang depan.',
    bayIndex: 5,
    side: 'right'
  },

  // Sisi Kiri (celah pilar k = 12, 11, 10, 9 — simetris sempurna dengan kanan)
  {
    id: 'batik',
    category: 'Indonesian Batik',
    title: 'Karya Seni Batik Nusantara',
    origin: 'Jawa Tengah, Yogyakarta & Pesisir Nusantara',
    history:
      'Seni melukis kain dengan perintang lilin malam menggunakan canting yang berkembang dari tradisi keraton hingga pesisir Nusantara dan diakui UNESCO sejak 2009.',
    culturalValue:
      'Setiap motif mengandung doa dan filosofi hidup—mulai dari keteguhan jiwa (Parang) hingga pengendalian diri dan kebijaksanaan (Kawung).',
    uniqueness:
      'Proses pembuatan batik tulis halus memakan waktu berminggu-minggu hingga berbulan-bulan dengan pewarna alami sogan, nila, dan mengkudu.',
    bayIndex: 12,
    side: 'left'
  },
  {
    id: 'raja-ampat',
    category: 'Raja Ampat',
    title: 'Keindahan Alam Papua Barat Daya',
    origin: 'Kabupaten Raja Ampat, Papua Barat Daya',
    history:
      'Gugusan lebih dari 1.500 pulau kecil dan gugusan karst purba di pusat Segitiga Terumbu Karang dunia yang dijaga melalui kearifan lokal masyarakat adat Papua.',
    culturalValue:
      'Menerapkan tradisi adat Sasi Laut—larangan sementara mengambil hasil laut agar ekosistem terumbu karang pulih secara alami (sejalan dengan SDG 11.4 & 14).',
    uniqueness:
      'Memiliki keanekaragaman hayati laut tertinggi di bumi dengan lebih dari 75% spesies karang dunia serta laguna karst Wayag dan Piaynemo.',
    bayIndex: 11,
    side: 'left'
  },
  {
    id: 'wayang',
    category: 'Wayang Heritage',
    title: 'Seni Pertunjukan Wayang Kulit',
    origin: 'Jawa, Bali & Nusantara',
    history:
      'Seni teater bayangan berusia lebih dari seribu tahun yang diakui UNESCO sebagai Masterpiece of Oral and Intangible Heritage of Humanity.',
    culturalValue:
      'Menjadi media pendidikan moral, filsafat hidup, dan kritik sosial melalui kisah epos Ramayana dan Mahabharata yang dibawakan sang Dalang semalam suntuk.',
    uniqueness:
      'Perpaduan seni tatahan kulit kerbau halus (sunggingan emas), musik gamelan, sastra tembang, dan permainan bayangan lampu blencong.',
    bayIndex: 10,
    side: 'left'
  },
  {
    id: 'traditional-attire',
    category: 'Traditional Attire',
    title: 'Pakaian Adat Indonesia',
    origin: 'Sabang hingga Merauke',
    history:
      'Busana adat Nusantara berkembang dari perpaduan teknik tenun asli Kepulauan Indonesia dengan pengaruh jalur perdagangan maritim sutera dan emas.',
    culturalValue:
      'Merepresentasikan status sosial, nilai kesantunan, identitas suku bangsa, serta kebanggaan dalam upacara pernikahan dan adat istiadat.',
    uniqueness:
      'Menggabungkan kekayaan tekstil seperti Songket Palembang, Kebaya Jawa, Payas Agung Bali, Baju Bodo Makassar, hingga mahkota siger dan cenderawasih.',
    bayIndex: 9,
    side: 'left'
  }
];

export type ArtifactId =
  | 'keris'
  | 'topeng'
  | 'wayang-kulit'
  | 'gamelan'
  | 'rumah-adat'
  | 'ornamen-batik';

export interface FloatingArtifactData {
  id: ArtifactId;
  name: string;
  origin: string;
  shortHistory: string;
  functionUse: string;
  culturalValue: string;
  funFact: string;
  position: [number, number, number];
}

export const FLOATING_ARTIFACTS: FloatingArtifactData[] = [
  // Sisi Kiri (3 artefak)
  {
    id: 'keris',
    name: 'Keris Tradisional Indonesia',
    origin: 'Jawa, Bali, Sumatra & Sulawesi',
    shortHistory:
      'Senjata pusaka asimetris yang berkembang sejak era kerajaan Hindu-Buddha di Nusantara (abad ke-9) dan diakui UNESCO sebagai Warisan Budaya Takbenda pada 2005.',
    functionUse:
      'Dahulu berfungsi sebagai senjata bela diri dan simbol kehormatan ksatria; kini menjadi pusaka keluarga dan kelengkapan busana adat resmi.',
    culturalValue:
      'Melambangkan keberanian, kebijaksanaan, serta keharmonisan antara sang empu (pembuat), pemilik, dan alam semesta melalui pamor bilah.',
    funFact:
      'Bilah keris ditempa oleh empu dari campuran besi, baja, dan batu meteorit (nikel) yang dilipat ratusan kali sehingga membentuk motif pamor alami.',
    position: [-8.8, 0, 8.2]
  },
  {
    id: 'topeng',
    name: 'Topeng Tradisional Nusantara',
    origin: 'Cirebon, Malang, Bali & Kalimantan',
    shortHistory:
      'Seni pahat topeng kayu telah hidup sejak masa prasejarah Nusantara sebagai sarana ritual penghormatan leluhur sebelum berkembang menjadi seni tari Topeng Panji dan Hudoq.',
    functionUse:
      'Digunakan dalam pementasan tari klasik, drama ritual tolak bala, dan upacara kesuburan panen masyarakat adat.',
    culturalValue:
      'Mengajarkan berbagai watak manusia—mulai dari kelembutan Panji yang suci hingga ketegasan Rahwana atau Klana.',
    funFact:
      'Penari Topeng Cirebon tradisional kerap menggigit bilah kulit atau kayu kecil di bagian dalam topeng untuk menahan topeng tanpa tali pengikat.',
    position: [-10.4, 0, 12.2]
  },
  {
    id: 'wayang-kulit',
    name: 'Wayang Kulit & Gunungan',
    origin: 'Jawa Tengah, Yogyakarta & Jawa Timur',
    shortHistory:
      'Gunungan (Kayon) adalah figur wayang paling sakral yang pertama dan terakhir ditancapkan di gedebog pisang dalam setiap pertunjukan wayang kulit.',
    functionUse:
      'Menandai pembukaan, pergantian babak (pathet), serta penutupan pementasan wayang kulit sekaligus simbol kosmos kehidupan.',
    culturalValue:
      'Pohon hayat di tengah Gunungan melambangkan keseimbangan alam semesta, perlindungan, dan perjalanan hidup manusia dari lahir hingga kembali ke Sang Pencipta.',
    funFact:
      'Satu figur wayang kulit dibuat dari kulit kerbau yang dikeringkan, ditatah manual dengan puluhan mata pahat baja, lalu disungging menggunakan warna emas dan alami.',
    position: [-8.8, 0, 16.2]
  },

  // Sisi Kanan (3 artefak)
  {
    id: 'gamelan',
    name: 'Gamelan & Gong Agung',
    origin: 'Jawa, Sunda & Bali',
    shortHistory:
      'Ansambel musik perkusi tradisional yang tercatat pada relief Candi Borobudur abad ke-8 dan diakui UNESCO sebagai Warisan Budaya Takbenda Dunia pada 2021.',
    functionUse:
      'Mengiringi upacara keraton, pertunjukan wayang, tari klasik, serta menjadi sarana terapi relaksasi dan kebersamaan komunitas.',
    culturalValue:
      'Menekankan harmoni kolektif—tidak ada satu instrumen pun yang menonjol sendirian, seluruh pemain saling mendengarkan satu sama lain.',
    funFact:
      'Gong Agung terbaik dibuat oleh pande gong dari perpaduan tembaga dan timah (perunggu) yang ditempa panas berhari-hari hingga menghasilkan getaran suara (ombak) yang panjang.',
    position: [8.8, 0, 8.2]
  },
  {
    id: 'rumah-adat',
    name: 'Miniatur Rumah Adat Gadang',
    origin: 'Minangkabau, Sumatera Barat',
    shortHistory:
      'Arsitektur vernakular Minangkabau yang dirancang secara turun-temurun untuk beradaptasi dengan iklim tropis lembap dan wilayah rawan gempa di Bukit Barisan.',
    functionUse:
      'Tempat tinggal keluarga besar matrilineal sekaligus balai musyawarah adat dan penyelenggaraan upacara kebesaran suku.',
    culturalValue:
      'Setiap bagian ruangan dan jumlah tiang (tonggak tuo) merepresentasikan struktur adat dan nilai gotong royong masyarakat.',
    funFact:
      'Rumah Gadang dibangun tanpa paku besi sama sekali—seluruh sambungan kayu menggunakan sistem pasak dan baji sehingga lentur menahan guncangan gempa.',
    position: [10.4, 0, 12.2]
  },
  {
    id: 'ornamen-batik',
    name: 'Ornamen Batik Kawung & Parang',
    origin: 'Yogyakarta & Surakarta',
    shortHistory:
      'Motif Kawung terinspirasi dari buah aren (kolang-kaling) yang tersusun simetris empat arah sejak abad ke-13, terlihat pula pada arca-arca candi era Majapahit.',
    functionUse:
      'Dahulu merupakan motif khusus kalangan keraton sebagai simbol kesucian hati dan keadilan seorang pemimpin; kini memperkaya kriya dan busana modern.',
    culturalValue:
      'Empat kelopak Kawung melambangkan pengendalian hawa nafsu serta kesadaran akan asal-usul dan tujuan hidup manusia.',
    funFact:
      'Titik kecil di tengah keempat kelopak Kawung melambangkan sumber energi kehidupan yang menjadi pusat keseimbangan kosmos Jawa.',
    position: [8.8, 0, 16.2]
  }
];
