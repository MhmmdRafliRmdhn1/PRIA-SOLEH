import React from 'react';
import { History, ShoppingCart, Sparkles, Store, X } from 'lucide-react';
import { marketplace, useMarketplace } from '../../state/marketplaceStore';
import { useMuseum } from '../../state/museumStore';
import { soundManager } from '../../utils/sound';
import { ProductFilter } from './ProductFilter';
import { ProductCard } from './ProductCard';
import { ProductDetail } from './ProductDetail';
import { CartPanel } from './CartPanel';
import { Checkout } from './Checkout';
import { OrderHistory } from './OrderHistory';

export const Marketplace: React.FC = () => {
  const isOpen = useMarketplace((s) => s.isOpen);
  const activeTab = useMarketplace((s) => s.activeTab);
  const products = useMarketplace((s) => s.products);
  const selectedProduct = useMarketplace((s) => s.selectedProduct);
  const provinceFilter = useMarketplace((s) => s.provinceFilter);
  const provinceName = useMarketplace((s) => s.provinceName);
  const loading = useMarketplace((s) => s.loading);
  const error = useMarketplace((s) => s.error);
  const cartCount = useMuseum((s) => s.cartCount);

  if (!isOpen) return null;

  const handleClose = () => {
    soundManager.playUiClick();
    marketplace.close();
  };

  return (
    <div
      className="mp-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Hybrid Marketplace CultureVerse"
      onClick={handleClose}
    >
      <div className="mp-modal glass" onClick={(e) => e.stopPropagation()}>
        <header className="mp-header">
          <div>
            <div className="floor-panel__eyebrow">
              <Sparkles size={13} /> EXPLORE TO UNLOCK · HYBRID MARKETPLACE
            </div>
            <h2 className="mp-title">
              {provinceName ? `Produk UMKM ${provinceName}` : 'Keranjang & Pesanan CultureVerse'}
            </h2>
          </div>

          <div className="mp-tabs">
            <button
              type="button"
              className={`chip-btn ${activeTab === 'catalog' ? 'mp-tab-on' : ''}`}
              onClick={() => {
                soundManager.playUiClick();
                marketplace.setTab('catalog');
              }}
            >
              <Store size={14} />
              <span>Katalog</span>
            </button>
            <button
              type="button"
              className={`chip-btn ${activeTab === 'cart' || activeTab === 'checkout' ? 'mp-tab-on' : ''}`}
              onClick={() => {
                soundManager.playUiClick();
                marketplace.setTab('cart');
              }}
            >
              <ShoppingCart size={14} />
              <span>Keranjang ({cartCount})</span>
            </button>
            <button
              type="button"
              className={`chip-btn ${activeTab === 'orders' ? 'mp-tab-on' : ''}`}
              onClick={() => {
                soundManager.playUiClick();
                marketplace.setTab('orders');
              }}
            >
              <History size={14} />
              <span>Riwayat Pesanan</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={handleClose}
              aria-label="Tutup Marketplace"
              title="Tutup"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        <div className="mp-content">
          {error && activeTab === 'catalog' && <div className="login-card__err">{error}</div>}

          {activeTab === 'catalog' &&
            (!provinceFilter ? (
              <div className="mp-empty">
                <Store size={36} color="#a8760b" style={{ opacity: 0.65 }} />
                <h3>Kunjungi Provinsi Terlebih Dahulu</h3>
                <p>
                  Jelajahi pulau dan selesaikan eksplorasi provinsi di museum 3D untuk membuka dan melihat
                  Produk UMKM khas daerah tersebut.
                </p>
              </div>
            ) : selectedProduct ? (
              <ProductDetail product={selectedProduct} />
            ) : (
              <>
                <ProductFilter />
                {loading ? (
                  <div className="mp-empty">
                    <p>Memuat produk UMKM {provinceName}...</p>
                  </div>
                ) : products.length === 0 ? (
                  <div className="mp-empty">
                    <p>Belum ada produk UMKM yang sesuai filter di provinsi {provinceName}.</p>
                    <button
                      type="button"
                      className="chip-btn"
                      onClick={() => marketplace.clearFilters()}
                    >
                      Reset Filter
                    </button>
                  </div>
                ) : (
                  <div className="mp-grid">
                    {products.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                )}
              </>
            ))}

          {activeTab === 'cart' && <CartPanel />}
          {activeTab === 'checkout' && <Checkout />}
          {activeTab === 'orders' && <OrderHistory />}
        </div>
      </div>
    </div>
  );
};
