import { useSyncExternalStore } from 'react';
import type { IslandId } from '../data/types';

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
}

type Listener = () => void;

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
  hoverProvince: null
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
  login: (userName: string) =>
    set({
      isLoggedIn: true,
      userName: userName.trim() || 'Pengunjung',
      viewState: 'main',
      authGuardOpen: false
    }),
  logout: () => set({ isLoggedIn: false, userName: null, cartCount: 0, actionNotice: null }),
  openAuthGuard: () => set({ authGuardOpen: true }),
  closeAuthGuard: () => set({ authGuardOpen: false }),
  clearNotice: () => set({ actionNotice: null }),
  addToCart: (productName: string) => {
    if (!state.isLoggedIn) {
      set({ authGuardOpen: true });
      return false;
    }
    set({ cartCount: state.cartCount + 1 });
    showNotice(`"${productName}" ditambahkan ke keranjang.`);
    return true;
  },
  buyProduct: (productName: string) => {
    if (!state.isLoggedIn) {
      set({ authGuardOpen: true });
      return false;
    }
    showNotice(`Pesanan untuk "${productName}" sedang diproses.`);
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
  openZone: (id: IslandId) => set({ activeZone: id, selectedProvince: null, hoverProvince: null }),
  closeZone: () => set({ activeZone: null, selectedProvince: null, hoverProvince: null }),
  selectProvince: (id: string | null) => set({ selectedProvince: id }),
  hoverProvince: (id: string | null) => set({ hoverProvince: id })
};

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
