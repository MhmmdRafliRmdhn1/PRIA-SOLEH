const TOKEN_KEY = 'cultureverse_token';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

export interface ApiUser {
  id: number;
  name: string;
  email: string;
  role: 'visitor' | 'admin';
}

export interface MarketplaceCategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

export interface MarketplaceProduct {
  id: number;
  seller_id: number;
  category_id: number;
  category_name: string;
  category_slug: string;
  seller_name: string;
  seller_location: string | null;
  seller_description?: string | null;
  name: string;
  description: string;
  price: number;
  stock: number;
  source_type: 'internal' | 'shopee';
  shopee_url: string | null;
  image_url: string | null;
  region: string | null;
  province_id?: string | null;
  is_active: number;
  images?: Array<{ id: number; product_id: number; image_url: string; is_primary: number }>;
  artifact_ids?: string[];
}

export interface CartItemData {
  id: number;
  product_id: number | null;
  product_name: string;
  quantity: number;
  price: number;
  stock: number;
  subtotal: number;
  image_url: string | null;
  source_type: 'internal' | 'shopee';
}

export interface OrderItemData {
  id: number;
  order_id: number;
  product_id: number | null;
  product_name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface OrderData {
  id: number;
  user_id: number;
  product_name: string;
  status: string;
  total_amount: number;
  payment_status: string;
  payment_method: string | null;
  customer_name: string | null;
  shipping_address: string | null;
  notes: string | null;
  created_at: string;
  items: OrderItemData[];
}

export function getStoredToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `HTTP ${res.status}`);
  }
  return data as T;
}

export const api = {
  login: (email: string, password: string) =>
    request<{ token: string; user: ApiUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    }),

  register: (name: string, email: string, password: string) =>
    request<{ token: string; user: ApiUser }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    }),

  me: () => request<{ user: ApiUser & { userId?: number } }>('/api/auth/me'),

  getCart: () =>
    request<{ items: CartItemData[]; count: number; total_amount: number }>('/api/cart'),

  addToCart: (productName: string) =>
    request<{ count: number }>('/api/cart', {
      method: 'POST',
      body: JSON.stringify({ product_name: productName })
    }),

  addProductToCart: (productId: number, quantity = 1) =>
    request<{ count: number }>('/api/cart', {
      method: 'POST',
      body: JSON.stringify({ product_id: productId, quantity })
    }),

  updateCartItem: (cartId: number, quantity: number) =>
    request<{ updated: boolean; quantity: number }>(`/api/cart/${cartId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity })
    }),

  removeCartItem: (cartId: number) =>
    request<{ deleted: boolean }>(`/api/cart/${cartId}`, {
      method: 'DELETE'
    }),

  createOrder: (productName: string) =>
    request<{ order: OrderData }>('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ product_name: productName })
    }),

  checkoutOrder: (payload: { customer_name: string; shipping_address: string; notes?: string }) =>
    request<{ order: OrderData }>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  getOrders: () => request<{ orders: OrderData[] }>('/api/orders'),

  getOrder: (id: number) => request<{ order: OrderData }>(`/api/orders/${id}`),

  getMarketplaceCategories: () =>
    request<{ categories: MarketplaceCategory[] }>('/api/marketplace/categories'),

  getMarketplaceProducts: (params?: {
    category?: string;
    source_type?: string;
    region?: string;
    province_id?: string;
    artifact_id?: string;
    search?: string;
  }) => {
    const sp = new URLSearchParams();
    if (params?.category && params.category !== 'all') sp.set('category', params.category);
    if (params?.source_type && params.source_type !== 'all') sp.set('source_type', params.source_type);
    if (params?.region && params.region !== 'all') sp.set('region', params.region);
    if (params?.province_id && params.province_id !== 'all') sp.set('province_id', params.province_id);
    if (params?.artifact_id) sp.set('artifact_id', params.artifact_id);
    if (params?.search?.trim()) sp.set('search', params.search.trim());
    const qs = sp.toString();
    return request<{ products: MarketplaceProduct[] }>(`/api/marketplace/products${qs ? `?${qs}` : ''}`);
  },

  getVisitedProvinces: () =>
    request<{ visited_provinces: string[] }>('/api/provinces/visited'),

  visitProvinces: (provinceIds: string[]) =>
    request<{ visited_provinces: string[] }>('/api/provinces/visit', {
      method: 'POST',
      body: JSON.stringify({ province_ids: provinceIds })
    }),

  getMarketplaceProduct: (id: number) =>
    request<{ product: MarketplaceProduct }>(`/api/marketplace/products/${id}`),

  trackEvent: (eventType: string, targetId: string) =>
    request<{ recorded: boolean }>('/api/analytics', {
      method: 'POST',
      body: JSON.stringify({ event_type: eventType, target_id: targetId })
    }).catch(() => undefined),

  getAnalyticsSummary: () =>
    request<{
      total_visits: number;
      top_targets: Array<{ event_type: string; target_id: string; views: number }>;
    }>('/api/analytics/summary'),

  getComments: () =>
    request<{
      comments: Array<{
        id: number;
        author_name: string;
        message: string;
        rating: number | null;
        created_at: string;
      }>;
    }>('/api/comments?target_type=museum&target_id=global'),

  postComment: (authorName: string, message: string, rating: number) =>
    request<{
      comment: {
        id: number;
        author_name: string;
        message: string;
        rating: number | null;
        created_at: string;
      };
    }>('/api/comments', {
      method: 'POST',
      body: JSON.stringify({
        author_name: authorName,
        target_type: 'museum',
        target_id: 'global',
        message,
        rating
      })
    })
};
