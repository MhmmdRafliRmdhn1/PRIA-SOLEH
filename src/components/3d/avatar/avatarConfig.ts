/**
 * Konfigurasi avatar. Untuk mengganti dengan model GLB sendiri:
 *  1. Letakkan file di  public/models/telkom-student.glb
 *  2. (opsional) beri nama klip animasi mengandung "idle", "walk"/"jalan", "run"/"lari"
 *  Jika file tidak ada, avatar prosedural di bawah otomatis dipakai.
 */
export const AVATAR_GLB_URL = '/models/telkom-student.glb';

/** Tinggi target avatar (m). GLB akan diskalakan ke tinggi ini. */
export const AVATAR_HEIGHT = 1.72;

/** Palet pengunjung museum masa depan CultureVerse: ivory, champagne gold & gelap modern. */
export const UNIFORM = {
  jacket: '#f6f1e4',
  jacketShade: '#e5dac1',
  innerShirt: '#2b2622',
  trim: '#d4a238',
  pants: '#1d2026',
  shoe: '#f7f4ec',
  sole: '#2b2b30',
  skin: '#dca882',
  hair: '#1c1512'
} as const;

// Parameter fisika kapsul (sama seperti sebelumnya agar collision tetap konsisten)
export const HALF_H = 0.52;
export const RAD = 0.28;
export const SPAWN_Y = HALF_H + RAD + 0.08;
export const VIS_OFFSET_Y = -(SPAWN_Y - 0.05);

export const WALK_SPEED = 4.4;
export const RUN_SPEED = 8.2;
