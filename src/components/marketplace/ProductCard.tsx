import React from 'react';
import { ExternalLink, MapPin, ShoppingCart, Store } from 'lucide-react';
import type { MarketplaceProduct } from '../../utils/api';
import { formatRupiah, marketplace } from '../../state/marketplaceStore';
import { soundManager } from '../../utils/sound';

interface ProductCardProps {
  product: MarketplaceProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const isShopee = product.source_type === 'shopee';
  const outOfStock = !isShopee && product.stock <= 0;

  return (
    <article className="mp-card">
      <div
        className="mp-card__media"
        onClick={() => {
          soundManager.playUiClick();
          void marketplace.selectProduct(product);
        }}
      >
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} loading="lazy" />
        ) : (
          <div className="mp-card__placeholder">
            <Store size={28} color="#a8760b" />
          </div>
        )}
        <span className={`mp-badge ${isShopee ? 'mp-badge--shopee' : 'mp-badge--internal'}`}>
          {isShopee ? 'Shopee Partner' : 'CultureVerse Official'}
        </span>
      </div>

      <div className="mp-card__body">
        <div className="mp-card__meta">
          <span>{product.category_name}</span>
          {product.region && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              <MapPin size={11} /> {product.region}
            </span>
          )}
        </div>

        <h4
          className="mp-card__title"
          onClick={() => {
            soundManager.playUiClick();
            void marketplace.selectProduct(product);
          }}
        >
          {product.name}
        </h4>

        <div className="mp-card__seller">{product.seller_name}</div>

        <div className="mp-card__price-row">
          <span className="mp-card__price">{formatRupiah(product.price)}</span>
          {!isShopee && (
            <span className="mp-card__stock">
              {outOfStock ? 'Stok habis' : `Stok: ${product.stock}`}
            </span>
          )}
        </div>

        <div className="mp-card__actions">
          <button
            type="button"
            className="chip-btn"
            style={{ flex: 1, justifyContent: 'center', fontSize: 12, padding: '7px 10px' }}
            onClick={() => {
              soundManager.playUiClick();
              void marketplace.selectProduct(product);
            }}
          >
            Detail
          </button>

          {isShopee ? (
            <a
              href={product.shopee_url || 'https://shopee.co.id'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shopee"
              onClick={() => soundManager.playUiClick()}
            >
              <span>Beli di Shopee</span>
              <ExternalLink size={13} />
            </a>
          ) : (
            <button
              type="button"
              className="btn-gold"
              disabled={outOfStock}
              style={{ flex: 1.2, justifyContent: 'center', fontSize: 12, padding: '7px 10px' }}
              onClick={() => {
                soundManager.playInteractChime();
                void marketplace.addToCart(product, 1);
              }}
            >
              <ShoppingCart size={13} />
              <span>{outOfStock ? 'Habis' : '+ Keranjang'}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
