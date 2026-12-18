import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { formatRupiah, marketplace, useMarketplace } from '../../state/marketplaceStore';
import { soundManager } from '../../utils/sound';

export const CartPanel: React.FC = () => {
  const items = useMarketplace((s) => s.cartItems);
  const total = useMarketplace((s) => s.cartTotal);
  const submitting = useMarketplace((s) => s.submitting);

  if (items.length === 0) {
    return (
      <div className="mp-empty">
        <ShoppingCart size={36} color="#a8760b" style={{ opacity: 0.6 }} />
        <h3>Keranjang Internal Masih Kosong</h3>
        <p>Jelajahi katalog produk UMKM CultureVerse untuk menambahkan karya kriya dan budaya ke keranjang.</p>
        <button
          type="button"
          className="btn-gold"
          onClick={() => {
            soundManager.playUiClick();
            marketplace.setTab('catalog');
          }}
        >
          Lihat Katalog Produk
        </button>
      </div>
    );
  }

  return (
    <div className="mp-cart">
      <div className="mp-cart__list">
        {items.map((item) => (
          <div key={item.id} className="mp-cart-item">
            <div className="mp-cart-item__img">
              {item.image_url ? (
                <img src={item.image_url} alt={item.product_name} />
              ) : (
                <ShoppingCart size={20} color="#a8760b" />
              )}
            </div>

            <div className="mp-cart-item__info">
              <div className="mp-cart-item__name">{item.product_name}</div>
              <div className="mp-cart-item__unit">
                {item.price > 0 ? formatRupiah(item.price) : 'Produk Katalog Wilayah'}
              </div>
            </div>

            <div className="mp-qty">
              <button
                type="button"
                disabled={submitting}
                onClick={() => {
                  soundManager.playUiClick();
                  void marketplace.updateCartQty(item.id, item.quantity - 1);
                }}
                aria-label="Kurangi"
              >
                <Minus size={13} />
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                disabled={submitting || (item.product_id !== null && item.quantity >= item.stock)}
                onClick={() => {
                  soundManager.playUiClick();
                  void marketplace.updateCartQty(item.id, item.quantity + 1);
                }}
                aria-label="Tambah"
              >
                <Plus size={13} />
              </button>
            </div>

            <div className="mp-cart-item__sub">{formatRupiah(item.subtotal)}</div>

            <button
              type="button"
              className="icon-btn"
              disabled={submitting}
              onClick={() => {
                soundManager.playUiClick();
                void marketplace.removeCartItem(item.id);
              }}
              aria-label="Hapus item"
              title="Hapus"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="mp-cart__summary">
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink-2)' }}>Total Estimasi Pesanan</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#8f6200' }}>{formatRupiah(total)}</div>
        </div>
        <button
          type="button"
          className="btn-gold"
          onClick={() => {
            soundManager.playInteractChime();
            marketplace.setTab('checkout');
          }}
        >
          <span>Lanjut ke Checkout</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
};
