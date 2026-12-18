import React from 'react';
import { Clock, Package, Receipt } from 'lucide-react';
import { formatRupiah, marketplace, useMarketplace } from '../../state/marketplaceStore';

export const OrderHistory: React.FC = () => {
  const orders = useMarketplace((s) => s.orders);
  const lastCreatedOrder = useMarketplace((s) => s.lastCreatedOrder);

  if (orders.length === 0) {
    return (
      <div className="mp-empty">
        <Receipt size={36} color="#a8760b" style={{ opacity: 0.6 }} />
        <h3>Belum Ada Riwayat Pesanan</h3>
        <p>Pesanan produk internal CultureVerse yang Anda buat akan tampil di sini.</p>
        <button type="button" className="btn-gold" onClick={() => marketplace.setTab('catalog')}>
          Mulai Belanja
        </button>
      </div>
    );
  }

  return (
    <div className="mp-orders">
      {lastCreatedOrder && (
        <div className="mp-notice-box" style={{ marginBottom: 14 }}>
          <Clock size={16} color="#a8760b" style={{ flexShrink: 0 }} />
          <div>
            Pesanan <b>#{lastCreatedOrder.id}</b> berhasil dibuat dengan status <b>{lastCreatedOrder.status}</b>.
            Pembayaran belum dilakukan (<code>{lastCreatedOrder.payment_status}</code>).
          </div>
        </div>
      )}

      {orders.map((order) => (
        <div key={order.id} className="mp-order-card">
          <div className="mp-order-card__head">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 14 }}>
                <Package size={15} color="#a8760b" />
                <span>Pesanan #{order.id}</span>
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 2 }}>
                {new Date(order.created_at + 'Z').toLocaleString('id-ID')}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className="mp-tag">{order.status}</span>
              <span className="mp-badge mp-badge--shopee">
                {order.payment_status === 'paid' ? 'Lunas' : 'Belum Dibayar (unpaid)'}
              </span>
            </div>
          </div>

          {order.items && order.items.length > 0 ? (
            <div className="mp-order-card__items">
              {order.items.map((it) => (
                <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>
                    {it.product_name} × {it.quantity}
                  </span>
                  <span>{formatRupiah(it.subtotal)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 13, marginTop: 8 }}>{order.product_name}</div>
          )}

          <div className="mp-order-card__foot">
            <span>{order.shipping_address ? `Tujuan: ${order.shipping_address}` : 'Pesanan Museum'}</span>
            <strong>Total: {formatRupiah(order.total_amount)}</strong>
          </div>
        </div>
      ))}
    </div>
  );
};
