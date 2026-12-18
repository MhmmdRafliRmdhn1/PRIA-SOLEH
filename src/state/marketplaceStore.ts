import { useSyncExternalStore } from 'react';
import {
  api,
  getStoredToken,
  type CartItemData,
  type MarketplaceCategory,
  type MarketplaceProduct,
  type OrderData
} from '../utils/api';
import { museum } from './museumStore';

export type MarketplaceTab = 'catalog' | 'cart' | 'checkout' | 'orders';

export interface MarketplaceState {
  isOpen: boolean;
  activeTab: MarketplaceTab;
  products: MarketplaceProduct[];
  categories: MarketplaceCategory[];
  selectedProduct: MarketplaceProduct | null;
  search: string;
  categoryFilter: string;
  sourceFilter: 'all' | 'internal' | 'shopee';
  regionFilter: string;
  provinceFilter: string | null;
  provinceName: string | null;
  artifactFilter: string | null;
  cartItems: CartItemData[];
  cartTotal: number;
  orders: OrderData[];
  loading: boolean;
  submitting: boolean;
  error: string | null;
  lastCreatedOrder: OrderData | null;
}

type Listener = () => void;

let state: MarketplaceState = {
  isOpen: false,
  activeTab: 'catalog',
  products: [],
  categories: [],
  selectedProduct: null,
  search: '',
  categoryFilter: 'all',
  sourceFilter: 'all',
  regionFilter: 'all',
  provinceFilter: null,
  provinceName: null,
  artifactFilter: null,
  cartItems: [],
  cartTotal: 0,
  orders: [],
  loading: false,
  submitting: false,
  error: null,
  lastCreatedOrder: null
};

const listeners = new Set<Listener>();

const set = (patch: Partial<MarketplaceState>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
}

export const marketplace = {
  getState: () => state,
  subscribe: (l: Listener) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },

  open: (
    tab: MarketplaceTab = 'catalog',
    opts?: { artifactId?: string; region?: string; provinceId?: string; provinceName?: string }
  ) => {
    if ((tab === 'cart' || tab === 'checkout' || tab === 'orders') && !museum.getState().isLoggedIn) {
      museum.openAuthGuard();
      return;
    }
    set({
      isOpen: true,
      activeTab: tab,
      selectedProduct: null,
      error: null,
      artifactFilter: opts?.artifactId ?? null,
      regionFilter: opts?.region ?? 'all',
      provinceFilter: opts?.provinceId ?? state.provinceFilter,
      provinceName: opts?.provinceName ?? state.provinceName
    });
    void marketplace.loadCategories();
    void marketplace.loadProducts();
    if (museum.getState().isLoggedIn && getStoredToken()) {
      void marketplace.loadCart();
      if (tab === 'orders') void marketplace.loadOrders();
    }
  },

  close: () =>
    set({
      isOpen: false,
      selectedProduct: null,
      error: null
    }),

  setTab: (tab: MarketplaceTab) => {
    if ((tab === 'cart' || tab === 'checkout' || tab === 'orders') && !museum.getState().isLoggedIn) {
      museum.openAuthGuard();
      return;
    }
    set({ activeTab: tab, selectedProduct: null, error: null });
    if (tab === 'cart' || tab === 'checkout') void marketplace.loadCart();
    if (tab === 'orders') void marketplace.loadOrders();
  },

  setFilter: (patch: {
    search?: string;
    categoryFilter?: string;
    sourceFilter?: 'all' | 'internal' | 'shopee';
    regionFilter?: string;
    artifactFilter?: string | null;
  }) => {
    set(patch);
    void marketplace.loadProducts();
  },

  clearFilters: () => {
    set({
      search: '',
      categoryFilter: 'all',
      sourceFilter: 'all',
      regionFilter: 'all',
      artifactFilter: null
    });
    void marketplace.loadProducts();
  },

  loadCategories: async () => {
    try {
      const res = await api.getMarketplaceCategories();
      set({ categories: res.categories });
    } catch {
      // ignore
    }
  },

  loadProducts: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.getMarketplaceProducts({
        category: state.categoryFilter,
        source_type: state.sourceFilter,
        region: state.regionFilter,
        province_id: state.provinceFilter ?? undefined,
        artifact_id: state.artifactFilter ?? undefined,
        search: state.search
      });
      set({ products: res.products, loading: false });
    } catch (err) {
      set({
        loading: false,
        error: err instanceof Error ? err.message : 'Gagal memuat katalog produk.'
      });
    }
  },

  selectProduct: async (product: MarketplaceProduct | null) => {
    if (!product) {
      set({ selectedProduct: null });
      return;
    }
    set({ selectedProduct: product });
    try {
      const res = await api.getMarketplaceProduct(product.id);
      set({ selectedProduct: res.product });
    } catch {
      // keep summary product
    }
  },

  loadCart: async () => {
    if (!getStoredToken()) {
      set({ cartItems: [], cartTotal: 0 });
      return;
    }
    try {
      const res = await api.getCart();
      set({ cartItems: res.items, cartTotal: res.total_amount });
      museum.syncCartCount(res.count);
    } catch {
      // ignore
    }
  },

  addToCart: async (product: MarketplaceProduct, quantity = 1) => {
    if (!museum.getState().isLoggedIn || !getStoredToken()) {
      museum.openAuthGuard();
      return false;
    }
    if (product.source_type === 'shopee') {
      set({ error: 'Produk Shopee tidak dapat dimasukkan ke keranjang internal CultureVerse.' });
      return false;
    }
    set({ submitting: true, error: null });
    try {
      const res = await api.addProductToCart(product.id, quantity);
      museum.syncCartCount(res.count);
      await marketplace.loadCart();
      set({ submitting: false });
      return true;
    } catch (err) {
      set({
        submitting: false,
        error: err instanceof Error ? err.message : 'Gagal menambahkan produk ke keranjang.'
      });
      return false;
    }
  },

  updateCartQty: async (cartId: number, quantity: number) => {
    if (quantity < 1) {
      return marketplace.removeCartItem(cartId);
    }
    set({ submitting: true, error: null });
    try {
      await api.updateCartItem(cartId, quantity);
      await marketplace.loadCart();
      set({ submitting: false });
    } catch (err) {
      set({
        submitting: false,
        error: err instanceof Error ? err.message : 'Gagal memperbarui jumlah item.'
      });
    }
  },

  removeCartItem: async (cartId: number) => {
    set({ submitting: true, error: null });
    try {
      await api.removeCartItem(cartId);
      await marketplace.loadCart();
      set({ submitting: false });
    } catch (err) {
      set({
        submitting: false,
        error: err instanceof Error ? err.message : 'Gagal menghapus item.'
      });
    }
  },

  checkout: async (customerName: string, shippingAddress: string, notes?: string) => {
    if (!museum.getState().isLoggedIn || !getStoredToken()) {
      museum.openAuthGuard();
      return null;
    }
    set({ submitting: true, error: null });
    try {
      const res = await api.checkoutOrder({
        customer_name: customerName,
        shipping_address: shippingAddress,
        notes
      });
      await marketplace.loadCart();
      await marketplace.loadOrders();
      await marketplace.loadProducts();
      set({
        submitting: false,
        lastCreatedOrder: res.order,
        activeTab: 'orders'
      });
      return res.order;
    } catch (err) {
      set({
        submitting: false,
        error: err instanceof Error ? err.message : 'Gagal memproses checkout.'
      });
      return null;
    }
  },

  loadOrders: async () => {
    if (!getStoredToken()) {
      set({ orders: [] });
      return;
    }
    try {
      const res = await api.getOrders();
      set({ orders: res.orders });
    } catch {
      // ignore
    }
  }
};

export function useMarketplace<T>(selector: (s: MarketplaceState) => T): T {
  return useSyncExternalStore(
    marketplace.subscribe,
    () => selector(state),
    () => selector(state)
  );
}
