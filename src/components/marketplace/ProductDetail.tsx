import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, MapPin, Minus, Plus, ShoppingCart, Store } from 'lucide-react';
import type { MarketplaceProduct } from '../../utils/api';
import { formatRupiah, marketplace, useMarketplace } from '../../state/marketplaceStore';
import { soundManager } from '../../utils/sound';

interface ProductDetailProps {
  product: MarketplaceProduct;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const [qty, setQty] = useState(1);
  const submitting = useMarketplace((s) => s.submitting);
  const isShopee = product.source_type === 'shopee';
  const outOfStock = !isShopee && product.stock <= 0;

  return (
    <div className="mp-detail">
      <button
        type="button"
        className="chip-btn"
        style={{ alignSelf: 'flex-start', marginBottom: 12 }}
        onClick={() => {
          soundManager.playUiClick();
          void marketplace.selectProduct(null);
        }}
      >
        <ArrowLeft size={14} />
        <span>Kembali ke Katalog</span>
      </button>

      <div className="mp-detail__grid">
        <div className="mp-detail__image">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} />
          ) : (
            <div className="mp-card__placeholder" style={{ height: 300 }}>
              <Store size={42} color="#a8760b" />
            </div>
          )}
        </div>

        <div className="mp-detail__info">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className={`mp-badge ${isShopee ? 'mp-badge--shopee' : 'mp-badge--internal'}`}>
              {isShopee ? 'Mitra Shopee' : 'CultureVerse Official'}
            </span>
            <span className="mp-tag">{product.category_name}</span>
            {product.region && (
              <span className="mp-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={12} /> {product.region}
              </span>
            )}
          </div>

          <h2 className="mp-detail__title">{product.name}</h2>
          <div className="mp-detail__price">{formatRupiah(product.price)}</div>

          <p className="mp-detail__desc">{product.description}</p>

          <div className="floor-card" style={{ marginBottom: 14 }}>
            <div className="floor-card__label">Pengrajin / Penjual</div>
            <div className="floor-card__value">{product.seller_name}</div>
            {product.seller_location && (
              <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>{product.seller_location}</div>
            )}
          </div>

          {isShopee ? (
            <div className="mp-shopee-notice">
              <p>
                Produk ini tersedia melalui mitra resmi di <b>Shopee</b>. Pembelian akan diarahkan langsung ke
                halaman Shopee dan tidak diproses di keranjang internal CultureVerse.
              </p>
              <a
                href={product.shopee_url || 'https://shopee.co.id'}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shopee"
                style={{ width: '100%', justifyContent: 'center', padding: '11px 16px', fontSize: 14 }}
                onClick={() => soundManager.playInteractChime()}
              >
                <span>Buka Halaman Produk di Shopee</span>
                <ExternalLink size={15} />
              </a>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>
                  Stok tersedia: <b>{product.stock}</b>
                </span>
                <div className="mp-qty">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    aria-label="Kurangi jumlah"
                  >
                    <Minus size={14} />
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(Math.max(1, product.stock), q + 1))}
                    disabled={qty >= product.stock}
                    aria-label="Tambah jumlah"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  className="btn-gold"
                  style={{ flex: 1, justifyContent: 'center' }}
                  disabled={outOfStock || submitting}
                  onClick={async () => {
                    soundManager.playInteractChime();
                    const ok = await marketplace.addToCart(product, qty);
                    if (ok) marketplace.setTab('cart');
                  }}
                >
                  <ShoppingCart size={16} />
                  <span>{outOfStock ? 'Stok Habis' : submitting ? 'Menambahkan...' : 'Masukkan ke Keranjang'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
