import { useSyncExternalStore } from 'react';
import type { IslandId } from '../data/types';
import type { FloorRegionId } from '../data/floorMapRegions';
import type { ArtifactId, GalleryCategoryId } from '../data/galleryAndArtifacts';
import { api, getStoredToken, setStoredToken } from '../utils/api';

export type ViewState = 'landing' | 'login' | 'main';

export interface MuseumState {
  /** State tampilan utama tanpa reload scene 3D. */
  viewState: ViewState;
  /** Halaman asal sebelum membuka layar login. */
  previousView: 'landing' | 'main';
  /** Status autentikasi pengguna. */
  isLoggedIn: boolean;
  userName: string | null;
  /** Modal peringatan saat guest menekan Keranjang / Beli Produk. */
  authGuardOpen: boolean;
  /** Jumlah item di keranjang & pesan aksi singkat. */
  cartCount: number;
  actionNotice: string | null;
  /** Zona pulau yang sedang didekati pemain (dalam radius interaksi). */
  nearbyZone: IslandId | null;
  /** Zona yang panelnya sedang dibuka. */
  activeZone: IslandId | null;
  /** Pulau yang sedang dituju globe. */
  globeTarget: IslandId | null;
  selectedProvince: string | null;
  hoverProvince: string | null;
  /** Kedekatan & modal Kios Buku Tamu / Statistik Live. */
  nearKiosk: boolean;
  guestbookOpen: boolean;
  /** Paspor Budaya: daftar pulau & provinsi yang sudah dikunjungi. */
  visitedIslands: IslandId[];
  visitedProvinces: string[];
  /** Status Tur Terpandu Otomatis. */
  tourActive: boolean;
  /** Interactive Nusantara Floor Map state. */
  hoveredFloorRegion: FloorRegionId | null;
  selectedFloorRegion: FloorRegionId | null;
  floorRegionFocusPoint: [number, number, number] | null;
  /** Grand Heritage Gallery & Floating Cultural Artifacts state. */
  hoveredGalleryId: GalleryCategoryId | null;
  selectedGalleryId: GalleryCategoryId | null;
  hoveredArtifactId: ArtifactId | null;
  nearbyArtifactId: ArtifactId | null;
  selectedArtifactId: ArtifactId | null;
}

type Listener = () => void;

const VISITED_KEY = 'cultureverse_visited_islands';
const VISITED_PROVINCES_KEY = 'cultureverse_visited_provinces';

function loadVisitedIslands(): IslandId[] {
  try {
    const raw = window.localStorage.getItem(VISITED_KEY);
    return raw ? (JSON.parse(raw) as IslandId[]) : [];
  } catch {
    return [];
  }
}

function loadVisitedProvinces(): string[] {
  try {
    const raw = window.localStorage.getItem(VISITED_PROVINCES_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveVisitedProvinces(list: string[]) {
  try {
    window.localStorage.setItem(VISITED_PROVINCES_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

let state: MuseumState = {
  viewState: 'landing',
  previousView: 'landing',
  isLoggedIn: false,
  userName: null,
  authGuardOpen: false,
  cartCount: 0,
  actionNotice: null,
  nearbyZone: null,
  activeZone: null,
  globeTarget: null,
  selectedProvince: null,
  hoverProvince: null,
  nearKiosk: false,
  guestbookOpen: false,
  visitedIslands: typeof window !== 'undefined' ? loadVisitedIslands() : [],
  visitedProvinces: typeof window !== 'undefined' ? loadVisitedProvinces() : [],
  tourActive: false,
  hoveredFloorRegion: null,
  selectedFloorRegion: null,
  floorRegionFocusPoint: null,
  hoveredGalleryId: null,
  selectedGalleryId: null,
  hoveredArtifactId: null,
  nearbyArtifactId: null,
  selectedArtifactId: null
};
const listeners = new Set<Listener>();

const set = (patch: Partial<MuseumState>) => {
  let changed = false;
  for (const k of Object.keys(patch) as (keyof MuseumState)[]) {
    if (state[k] !== patch[k]) changed = true;
  }
  if (!changed) return;
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

let noticeTimer: number | undefined;
const showNotice = (msg: string) => {
  set({ actionNotice: msg });
  if (noticeTimer) window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => set({ actionNotice: null }), 3200);
};

export const museum = {
  getState: () => state,
  subscribe: (l: Listener) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  setViewState: (viewState: ViewState) =>
    set({
      viewState,
      previousView:
        viewState === 'login' && state.viewState !== 'login'
          ? state.viewState
          : state.previousView,
      authGuardOpen: false
    }),
  goBackFromLogin: () => set({ viewState: state.previousView, authGuardOpen: false }),
  login: (userName: string, token?: string) => {
    if (token) setStoredToken(token);
    set({
      isLoggedIn: true,
      userName: userName.trim() || 'Pengunjung',
      viewState: 'main',
      authGuardOpen: false
    });
    if (getStoredToken()) {
      api
        .getCart()
        .then((res) => set({ cartCount: res.count }))
        .catch(() => undefined);

      const syncProvinces =
        state.visitedProvinces.length > 0
          ? api.visitProvinces(state.visitedProvinces)
          : api.getVisitedProvinces();
      syncProvinces
        .then((res) => {
          const merged = Array.from(new Set([...state.visitedProvinces, ...res.visited_provinces]));
          saveVisitedProvinces(merged);
          set({ visitedProvinces: merged });
        })
        .catch(() => undefined);
    }
  },
  logout: () => {
    setStoredToken(null);
    set({ isLoggedIn: false, userName: null, cartCount: 0, actionNotice: null });
  },
  openAuthGuard: () => set({ authGuardOpen: true }),
  closeAuthGuard: () => set({ authGuardOpen: false }),
  clearNotice: () => set({ actionNotice: null }),
  showNotice: (msg: string) => showNotice(msg),
  syncCartCount: (cartCount: number) => set({ cartCount }),
  addToCart: (productName: string) => {
    if (!state.isLoggedIn) {
      set({ authGuardOpen: true });
      return false;
    }
    set({ cartCount: state.cartCount + 1 });
    showNotice(`"${productName}" ditambahkan ke keranjang.`);
    if (getStoredToken()) {
      api
        .addToCart(productName)
        .then((res) => set({ cartCount: res.count }))
        .catch(() => undefined);
    }
    return true;
  },
  buyProduct: (productName: string) => {
    if (!state.isLoggedIn) {
      set({ authGuardOpen: true });
      return false;
    }
    showNotice(`Pesanan untuk "${productName}" sedang diproses.`);
    if (getStoredToken()) {
      api.createOrder(productName).catch(() => undefined);
    }
    return true;
  },
  openCart: () => {
    if (!state.isLoggedIn) {
      set({ authGuardOpen: true });
      return false;
    }
    showNotice(
      state.cartCount > 0
        ? `Keranjang Anda berisi ${state.cartCount} produk UMKM.`
        : 'Keranjang Anda masih kosong.'
    );
    return true;
  },
  setNearbyZone: (id: IslandId | null) => set({ nearbyZone: id }),
  setGlobeTarget: (id: IslandId | null) => set({ globeTarget: id }),
  openZone: (id: IslandId) => {
    const visited = state.visitedIslands.includes(id)
      ? state.visitedIslands
      : [...state.visitedIslands, id];
    try {
      window.localStorage.setItem(VISITED_KEY, JSON.stringify(visited));
    } catch {
      // ignore
    }
    set({ activeZone: id, selectedProvince: null, hoverProvince: null, visitedIslands: visited });
    api.trackEvent('view_island', id);
  },
  closeZone: () => set({ activeZone: null, selectedProvince: null, hoverProvince: null }),
  selectProvince: (id: string | null) => {
    set({ selectedProvince: id });
    if (id) api.trackEvent('view_province', id);
  },
  visitProvince: (provinceId: string) => {
    const next = state.visitedProvinces.includes(provinceId)
      ? state.visitedProvinces
      : [...state.visitedProvinces, provinceId];
    saveVisitedProvinces(next);
    set({ visitedProvinces: next });
    api.trackEvent('visit_province', provinceId);
    if (getStoredToken()) {
      api
        .visitProvinces([provinceId])
        .then((res) => {
          const merged = Array.from(new Set([...state.visitedProvinces, ...res.visited_provinces]));
          saveVisitedProvinces(merged);
          set({ visitedProvinces: merged });
        })
        .catch(() => undefined);
    }
  },
  hoverProvince: (id: string | null) => set({ hoverProvince: id }),
  setNearKiosk: (nearKiosk: boolean) => set({ nearKiosk }),
  openGuestbook: () => set({ guestbookOpen: true }),
  closeGuestbook: () => set({ guestbookOpen: false }),
  setTourActive: (tourActive: boolean) => set({ tourActive }),
  setHoveredFloorRegion: (hoveredFloorRegion: FloorRegionId | null) => set({ hoveredFloorRegion }),
  selectFloorRegion: (id: FloorRegionId, focusPoint: [number, number, number]) => {
    set({
      selectedFloorRegion: id,
      floorRegionFocusPoint: focusPoint,
      selectedGalleryId: null,
      selectedArtifactId: null,
      tourActive: false
    });
    api.trackEvent('view_floor_region', id);
  },
  closeFloorRegion: () =>
    set({
      selectedFloorRegion: null,
      floorRegionFocusPoint: null
    }),
  setHoveredGallery: (hoveredGalleryId: GalleryCategoryId | null) => set({ hoveredGalleryId }),
  selectGallery: (id: GalleryCategoryId) => {
    set({
      selectedGalleryId: id,
      selectedArtifactId: null,
      selectedFloorRegion: null,
      floorRegionFocusPoint: null,
      tourActive: false
    });
    api.trackEvent('view_gallery', id);
  },
  closeGallery: () => set({ selectedGalleryId: null }),
  setHoveredArtifact: (hoveredArtifactId: ArtifactId | null) => set({ hoveredArtifactId }),
  setNearbyArtifact: (nearbyArtifactId: ArtifactId | null) => set({ nearbyArtifactId }),
  selectArtifact: (id: ArtifactId) => {
    set({
      selectedArtifactId: id,
      selectedGalleryId: null,
      selectedFloorRegion: null,
      floorRegionFocusPoint: null,
      tourActive: false
    });
    api.trackEvent('view_artifact', id);
  },
  closeArtifact: () => set({ selectedArtifactId: null })
};

// Pulihkan sesi login & keranjang dari backend saat halaman dimuat
if (typeof window !== 'undefined' && getStoredToken()) {
  api
    .me()
    .then(async (res) => {
      const cart = await api.getCart().catch(() => ({ count: 0 }));
      const provRes = await (state.visitedProvinces.length > 0
        ? api.visitProvinces(state.visitedProvinces)
        : api.getVisitedProvinces()
      ).catch(() => ({ visited_provinces: state.visitedProvinces }));
      const merged = Array.from(new Set([...state.visitedProvinces, ...provRes.visited_provinces]));
      saveVisitedProvinces(merged);
      set({
        isLoggedIn: true,
        userName: res.user.name,
        cartCount: cart.count,
        visitedProvinces: merged
      });
    })
    .catch(() => {
      setStoredToken(null);
    });
}

/** Hook reaktif dengan selector; komponen hanya render ulang saat nilai yang dipilih berubah. */
export function useMuseum<T>(selector: (s: MuseumState) => T): T {
  return useSyncExternalStore(
    museum.subscribe,
    () => selector(state),
    () => selector(state)
  );
}

/** Intensitas highlight per pulau (0..1), diperbarui oleh globe & dibaca zona untuk sinkronisasi cahaya. */
export const zoneEnergy: Record<IslandId, number> = {
  sumatera: 0,
  jawa: 0,
  kalimantan: 0,
  sulawesi: 0,
  papua: 0
};
