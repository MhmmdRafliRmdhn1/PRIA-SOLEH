import * as THREE from 'three';
import { GEO, type Ring } from './geo';
import type { IslandId } from './types';

export type FloorRegionId =
  | 'sumatra'
  | 'jawa'
  | 'kalimantan'
  | 'sulawesi'
  | 'bali-nusa-tenggara'
  | 'maluku'
  | 'papua';

export interface FloorRegionData {
  id: FloorRegionId;
  name: string;
  subtitle: string;
  description: string;
  budaya: string;
  rumahAdat: string;
  tarian: string;
  pakaianAdat: string;
  makananKhas: string;
  /** Jika wilayah memiliki paviliun pulau 3D terpisah di aula luar. */
  islandZoneId?: IslandId;
  /** Sorotan warisan & produk UMKM untuk mode Explore Region. */
  exploreHighlights: Array<{
    title: string;
    category: 'Budaya' | 'Kriya & UMKM' | 'Kuliner';
    detail: string;
  }>;
}

export const FLOOR_REGIONS: Record<FloorRegionId, FloorRegionData> = {
  sumatra: {
    id: 'sumatra',
    name: 'Sumatra',
    subtitle: 'Gerbang Barat Nusantara & Jalur Rempah',
    description:
      'Pulau paling barat Indonesia yang kaya akan sejarah kemaharajaan maritim Sriwijaya, tradisi matrilineal Minangkabau, dan kekayaan alam Bukit Barisan.',
    budaya: 'Tradisi Maritim Melayu, Adat Matrilineal Minangkabau, dan Falsafah Dalihan Na Tolu Batak',
    rumahAdat: 'Rumah Gadang (Minangkabau) & Rumah Bolon (Batak)',
    tarian: 'Tari Saman, Tari Piring, dan Tari Tor-Tor',
    pakaianAdat: 'Bundo Kanduang, Ulos Batak, dan Songket Melayu',
    makananKhas: 'Rendang, Pempek Palembang, dan Mie Aceh',
    islandZoneId: 'sumatera',
    exploreHighlights: [
      {
        title: 'Songket Palembang Benang Emas',
        category: 'Kriya & UMKM',
        detail: 'Kain tenun tangan ikonik berhias benang emas yang melambangkan keagungan dan kehormatan.'
      },
      {
        title: 'Tari Saman Gayo (UNESCO)',
        category: 'Budaya',
        detail: 'Tarian seribu tangan dengan harmoni tempo cepat dan syair petuah kehidupan.'
      },
      {
        title: 'Rendang Minangkabau',
        category: 'Kuliner',
        detail: 'Hidangan daging kaya rempah yang dimasak berjam-jam dengan filosofi musyawarah.'
      }
    ]
  },
  jawa: {
    id: 'jawa',
    name: 'Jawa',
    subtitle: 'Pusat Peradaban Keraton & Mahakarya Batik',
    description:
      'Pulau dengan warisan peradaban kuno Mataram, Majapahit, hingga Kesultanan yang melahirkan seni batik tulis, gamelan, keris, dan sastra pewayangan.',
    budaya: 'Filosofi Harmoni Memayu Hayuning Bawana, Wayang Kulit, dan Karawitan Gamelan',
    rumahAdat: 'Rumah Joglo dan Pendopo Agung',
    tarian: 'Tari Bedhaya Ketawang, Tari Jaipong, dan Reog Ponorogo',
    pakaianAdat: 'Kebaya Jawa, Beskap Keraton, dan Batik Parang',
    makananKhas: 'Gudeg Yogyakarta, Rawon Surabaya, dan Soto Betawi',
    islandZoneId: 'jawa',
    exploreHighlights: [
      {
        title: 'Batik Tulis Parang & Mega Mendung',
        category: 'Kriya & UMKM',
        detail: 'Karya perintang malam alami yang diakui UNESCO sebagai Warisan Budaya Takbenda Dunia.'
      },
      {
        title: 'Wayang Kulit & Gamelan',
        category: 'Budaya',
        detail: 'Seni pertunjukan bayangan yang memadukan seni rupa, musik, dan filsafat kehidupan.'
      },
      {
        title: 'Gudeg & Wedang Uwuh',
        category: 'Kuliner',
        detail: 'Kuliner tradisional keraton berbahan nangka muda dan minuman rempah hangat.'
      }
    ]
  },
  kalimantan: {
    id: 'kalimantan',
    name: 'Kalimantan',
    subtitle: 'Jantung Hutan Hujan & Kearifan Sungai',
    description:
      'Pulau terbesar ketiga di dunia yang menjadi paru-paru Nusantara dengan peradaban sungai yang kuat serta seni ukir dan manik-manik yang memesona.',
    budaya: 'Tradisi masyarakat Dayak, Budaya Pasar Terapung Banjar, dan Upacara Tiwah',
    rumahAdat: 'Rumah Betang (Rumah Panjang Dayak) & Rumah Bubungan Tinggi',
    tarian: 'Tari Hudoq, Tari Giring-Giring, dan Tari Radap Rahayu',
    pakaianAdat: 'King Baba dan King Bibinge',
    makananKhas: 'Soto Banjar, Ayam Cincane, dan Juhu Singkah',
    islandZoneId: 'kalimantan',
    exploreHighlights: [
      {
        title: 'Manik-Manik & Tenun Ulap Doyo',
        category: 'Kriya & UMKM',
        detail: 'Kerajinan serat daun doyo dan rangkaian manik bermotif flora-fauna keramat.'
      },
      {
        title: 'Tari Hudoq Suku Dayak',
        category: 'Budaya',
        detail: 'Tarian topeng ritual untuk memohon kesuburan tanah dan perlindungan panen.'
      },
      {
        title: 'Soto Banjar Rempah Kayu Manis',
        category: 'Kuliner',
        detail: 'Sup ayam beraroma kapulaga, cengkeh, dan kayu manis khas tepian Sungai Martapura.'
      }
    ]
  },
  sulawesi: {
    id: 'sulawesi',
    name: 'Sulawesi',
    subtitle: 'Tanah Para Pelaut Pinisi & Toraja',
    description:
      'Pulau berbentuk unik huruf K yang dikenal dengan kepiawaian pelaut Bugis-Makassar membangun kapal Pinisi serta tradisi arsitektur sakral Toraja.',
    budaya: 'Tradisi Pelayaran Pinisi (UNESCO), Rambu Solo Toraja, dan Nilai Siri na Pacce',
    rumahAdat: 'Tongkonan (Toraja) & Bola Soba (Bugis)',
    tarian: 'Tari Pakarena, Tari Kipas, dan Tari Maengket',
    pakaianAdat: 'Baju Bodo dan Jas Tutu',
    makananKhas: 'Coto Makassar, Tinutuan Manado, dan Pallubasa',
    islandZoneId: 'sulawesi',
    exploreHighlights: [
      {
        title: 'Miniatur & Seni Perahu Pinisi',
        category: 'Kriya & UMKM',
        detail: 'Warisan teknologi perkapalan kayu tradisional Bugis-Makassar tanpa paku besi.'
      },
      {
        title: 'Arsitektur & Ukiran Tongkonan',
        category: 'Budaya',
        detail: 'Rumah adat beratap lengkung perahu dengan ukiran geometris sarat filosofi leluhur.'
      },
      {
        title: 'Coto Makassar & Sambal Roa',
        category: 'Kuliner',
        detail: 'Sajian khas berempah pekat dari selatan hingga cita rasa segar dari utara Sulawesi.'
      }
    ]
  },
  'bali-nusa-tenggara': {
    id: 'bali-nusa-tenggara',
    name: 'Bali & Nusa Tenggara',
    subtitle: 'Kepulauan Dewata, Tenun Ikat & Savana Purba',
    description:
      'Rangkaian pulau eksotis dari Bali hingga Timor yang memadukan falsafah Tri Hita Karana, tradisi tenun ikat Sumba–Flores, serta warisan alam Komodo.',
    budaya: 'Falsafah Tri Hita Karana, Sistem Irigasi Subak (UNESCO), dan Tradisi Pasola Sumba',
    rumahAdat: 'Gapura Candi Bentar (Bali) & Mbaru Niang (Wae Rebo, Flores)',
    tarian: 'Tari Kecak, Tari Pendet, dan Tari Caci Manggarai',
    pakaianAdat: 'Payas Agung Bali & Kain Tenun Ikat Sumba-NTT',
    makananKhas: 'Ayam Betutu, Plecing Kangkung, dan Se’i Sapi Kupang',
    exploreHighlights: [
      {
        title: 'Tenun Ikat Hinggi Sumba Timur',
        category: 'Kriya & UMKM',
        detail: 'Kain ikat pewarna alami mengkudu dan nila dengan motif kuda dan naga laut.'
      },
      {
        title: 'Subak & Tari Kecak Bali',
        category: 'Budaya',
        detail: 'Harmoni spiritual antara manusia, alam, dan Sang Pencipta dalam seni serta pertanian.'
      },
      {
        title: 'Se’i Sapi & Ayam Betutu',
        category: 'Kuliner',
        detail: 'Daging asap khas Kupang dan ayam panggang bumbu genep kaya rempah dari Bali.'
      }
    ]
  },
  maluku: {
    id: 'maluku',
    name: 'Maluku',
    subtitle: 'Kepulauan Rempah Dunia (The Spice Islands)',
    description:
      'Gugusan seribu pulau yang menjadi pusat perdagangan pala dan cengkeh dunia sejak abad pertengahan serta melahirkan budaya persaudaraan Pela Gandong.',
    budaya: 'Tradisi Persaudaraan Pela Gandong, Bambu Gila, dan Kearifan Sasi Laut',
    rumahAdat: 'Baileo (Rumah Adat Maluku)',
    tarian: 'Tari Cakalele, Tari Lenso, dan Tari Bambu Gila',
    pakaianAdat: 'Baju Cele dan Manteren Lamo (Sultan Ternate)',
    makananKhas: 'Papeda Kuah Kuning, Ikan Asar, dan Kohu-Kohu',
    exploreHighlights: [
      {
        title: 'Kerajinan Kulit Kerang Mutiara & Minyak Kayu Putih',
        category: 'Kriya & UMKM',
        detail: 'Produk unggulan pesisir Kepulauan Maluku dari mutiara laut hingga atsiri rempah.'
      },
      {
        title: 'Budaya Pela Gandong & Sasi',
        category: 'Budaya',
        detail: 'Sistem hukum adat pelestarian laut dan ikatan persaudaraan lintas desa dan keyakinan.'
      },
      {
        title: 'Papeda & Ikan Kuah Pala Banda',
        category: 'Kuliner',
        detail: 'Bubur sagu lembut dipadukan kuah ikan kuning berbumbu pala asli Kepulauan Banda.'
      }
    ]
  },
  papua: {
    id: 'papua',
    name: 'Papua',
    subtitle: 'Mutiara Timur & Seni Ukir Kelas Dunia',
    description:
      'Tanah megabiodiversitas di ujung timur Indonesia yang termasyhur dengan seni ukir suku Asmat, anyaman noken, puncak salju abadi, dan Raja Ampat.',
    budaya: 'Tradisi Anyaman Noken (UNESCO), Seni Ukir Asmat, dan Bakar Batu',
    rumahAdat: 'Honai (Pegunungan Tengah) & Rumah Kariwari (Sentani)',
    tarian: 'Tari Sajojo, Tari Yospan, dan Tari Perang Papua',
    pakaianAdat: 'Koteka, Rok Rumbai, dan Hiasan Kepala Bulu Cenderawasih',
    makananKhas: 'Papeda Papua, Ikan Bungkus, dan Udang Selingkuh',
    islandZoneId: 'papua',
    exploreHighlights: [
      {
        title: 'Tas Noken Serat Kulit Kayu (UNESCO)',
        category: 'Kriya & UMKM',
        detail: 'Tas rajut tradisional yang dibawa di kepala dan menjadi simbol kesuburan serta perdamaian.'
      },
      {
        title: 'Seni Ukir Kayu Suku Asmat',
        category: 'Budaya',
        detail: 'Mahakarya pahatan kayu yang menghubungkan generasi hidup dengan roh para leluhur.'
      },
      {
        title: 'Papeda & Sate Ulat Sagu',
        category: 'Kuliner',
        detail: 'Sajian berbasis sagu alami dan kuliner hutan sagu yang diwariskan turun-temurun.'
      }
    ]
  }
};

export const FLOOR_REGION_ORDER: FloorRegionId[] = [
  'sumatra',
  'jawa',
  'kalimantan',
  'sulawesi',
  'bali-nusa-tenggara',
  'maluku',
  'papua'
];

/** Urutan koneksi garis energi antar wilayah di peta lantai. */
export const FLOOR_ENERGY_CONNECTIONS: Array<[FloorRegionId, FloorRegionId]> = [
  ['sumatra', 'jawa'],
  ['jawa', 'kalimantan'],
  ['kalimantan', 'sulawesi'],
  ['jawa', 'bali-nusa-tenggara'],
  ['sulawesi', 'maluku'],
  ['bali-nusa-tenggara', 'maluku'],
  ['maluku', 'papua']
];

export interface BuiltFloorRegion {
  id: FloorRegionId;
  geometry: THREE.ExtrudeGeometry;
  edges: THREE.EdgesGeometry;
  /** Titik pusat di bidang lokal peta [x, y, z] (dengan y di atas permukaan pulau). */
  anchor: [number, number, number];
}

// Koordinat referensi geografis seluruh Nusantara agar proporsi akurat:
// Bujur ~ 95..141 (tengah 118), Lintang ~ -11..6 (tengah -2.5)
const CENTER_LON = 118.0;
const CENTER_LAT = -2.4;
// Lebar total peta ~ 8.6 meter pada bidang lantai (46 derajat * 0.186 = 8.55m)
const MAP_SCALE = 0.186;
// Faktor koreksi garis lintang ringan di dekat ekuator agar proporsi vertikal rapi
const LAT_STRETCH = 1.08;

function ringBounds(ring: Ring): [number, number, number, number] {
  let minLon = 999;
  let minLat = 999;
  let maxLon = -999;
  let maxLat = -999;
  for (let i = 0; i < ring.length; i += 2) {
    const lon = ring[i] / 100;
    const lat = ring[i + 1] / 100;
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  }
  return [minLon, minLat, maxLon, maxLat];
}

function getRingsForRegion(id: FloorRegionId): Ring[] {
  switch (id) {
    case 'sumatra':
      return GEO.islands.sumatera;
    case 'jawa':
      return GEO.islands.jawa;
    case 'kalimantan':
      return GEO.islands.kalimantan;
    case 'sulawesi':
      return GEO.islands.sulawesi;
    case 'papua':
      return GEO.islands.papua;
    case 'bali-nusa-tenggara':
      return GEO.other.filter((r) => {
        const [minLon, minLat, maxLon, maxLat] = ringBounds(r);
        const cx = (minLon + maxLon) / 2;
        const cy = (minLat + maxLat) / 2;
        return cx >= 114.4 && cx <= 125.3 && cy <= -7.4;
      });
    case 'maluku':
      return GEO.other.filter((r) => {
        const [minLon, minLat, maxLon, maxLat] = ringBounds(r);
        const cx = (minLon + maxLon) / 2;
        const cy = (minLat + maxLat) / 2;
        return cx > 125.3 && cx <= 135.2 && cy >= -8.6 && cy <= 3.0;
      });
  }
}

const REGION_ANCHOR_COORDS: Record<FloorRegionId, [number, number]> = {
  sumatra: [101.5, -0.5],
  jawa: [110.2, -7.3],
  kalimantan: [114.0, 0.2],
  sulawesi: [120.2, -1.8],
  'bali-nusa-tenggara': [119.5, -8.8],
  maluku: [128.4, -2.5],
  papua: [137.8, -4.2]
};

export function projectGeoToFloor(lon: number, lat: number): [number, number] {
  const x = (lon - CENTER_LON) * MAP_SCALE;
  const z = -(lat - CENTER_LAT) * MAP_SCALE * LAT_STRETCH;
  return [x, z];
}

export function buildAllFloorRegions(): BuiltFloorRegion[] {
  const depth = 0.08;

  return FLOOR_REGION_ORDER.map((id) => {
    const rings = getRingsForRegion(id);
    const shapes: THREE.Shape[] = [];

    for (const ring of rings) {
      const pts: THREE.Vector2[] = [];
      for (let i = 0; i < ring.length; i += 2) {
        const lon = ring[i] / 100;
        const lat = ring[i + 1] / 100;
        // Shape berada di XY; nanti diputar -90 deg di sumbu X sehingga +Y shape menjadi -Z dunia (utara).
        const x = (lon - CENTER_LON) * MAP_SCALE;
        const y = (lat - CENTER_LAT) * MAP_SCALE * LAT_STRETCH;
        pts.push(new THREE.Vector2(x, y));
      }
      if (pts.length > 3) shapes.push(new THREE.Shape(pts));
    }

    const geometry = new THREE.ExtrudeGeometry(shapes, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: 1
    });
    // Putar agar menonjol ke atas (+Y) dan terbentang datar di lantai (XZ)
    geometry.rotateX(-Math.PI / 2);

    const edges = new THREE.EdgesGeometry(geometry, 32);
    const [aLon, aLat] = REGION_ANCHOR_COORDS[id];
    const [ax, az] = projectGeoToFloor(aLon, aLat);

    return {
      id,
      geometry,
      edges,
      anchor: [ax, depth + 0.06, az]
    };
  });
}
