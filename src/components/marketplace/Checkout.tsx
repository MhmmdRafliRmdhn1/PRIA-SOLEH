import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { formatRupiah, marketplace, useMarketplace } from '../../state/marketplaceStore';
import { useMuseum } from '../../state/museumStore';
import { soundManager } from '../../utils/sound';

export const Checkout: React.FC = () => {
  const userName = useMuseum((s) => s.userName);
  const items = useMarketplace((s) => s.cartItems);
  const total = useMarketplace((s) => s.cartTotal);
  const submitting = useMarketplace((s) => s.submitting);
  const error = useMarketplace((s) => s.error);

  const [customerName, setCustomerName] = useState(userName || '');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formErr, setFormErr] = useState('');

  useEffect(() => {
    if (userName && !customerName) setCustomerName(userName);
  }, [userName, customerName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !address.trim()) {
      setFormErr('Mohon lengkapi nama penerima dan alamat pengiriman.');
      return;
    }
    setFormErr('');
    soundManager.playInteractChime();
    await marketplace.checkout(customerName.trim(), address.trim(), notes.trim() || undefined);
  };

  if (items.length === 0) {
    return (
      <div className="mp-empty">
        <p>Tidak ada item untuk di-checkout.</p>
        <button type="button" className="btn-gold" onClick={() => marketplace.setTab('catalog')}>
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  return (
    <div className="mp-checkout">
      <button
        type="button"
        className="chip-btn"
        style={{ alignSelf: 'flex-start', marginBottom: 12 }}
        onClick={() => marketplace.setTab('cart')}
      >
        <ArrowLeft size={14} />
        <span>Kembali ke Keranjang</span>
      </button>

      <div className="mp-checkout__grid">
        <form className="mp-checkout__form" onSubmit={handleSubmit}>
          <h3>Data Pengiriman &amp; Simulasi Checkout</h3>

          <div className="mp-notice-box">
            <AlertCircle size={16} color="#a8760b" style={{ flexShrink: 0 }} />
            <div>
              <strong>Simulasi Pesanan (Belum Ada Pembayaran):</strong> Pesanan akan dicatat ke database
              dengan status <code>pending</code> dan pembayaran <code>unpaid</code>. Integrasi payment gateway
              akan ditambahkan pada tahap berikutnya.
            </div>
          </div>

          <label className="field">
            <span>Nama Penerima</span>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Nama lengkap penerima"
            />
          </label>

          <label className="field">
            <span>Alamat Pengiriman</span>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Jalan, Kota, Provinsi, Kode Pos"
            />
          </label>

          <label className="field">
            <span>Catatan untuk Pengrajin (Opsional)</span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: bungkus kado museum"
            />
          </label>

          {(formErr || error) && <div className="login-card__err">{formErr || error}</div>}

          <button type="submit" className="btn-gold" disabled={submitting} style={{ justifyContent: 'center' }}>
            <CheckCircle2 size={16} />
            <span>{submitting ? 'Membuat Pesanan...' : 'Buat Pesanan (Simulasi Checkout)'}</span>
          </button>
        </form>

        <div className="mp-checkout__summary">
          <h4>Ringkasan Pesanan ({items.length} produk)</h4>
          <div style={{ display: 'grid', gap: 8, margin: '10px 0 14px' }}>
            {items.map((it) => (
              <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span>
                  {it.product_name} × {it.quantity}
                </span>
                <strong>{formatRupiah(it.subtotal)}</strong>
              </div>
            ))}
          </div>
          <div
            style={{
              borderTop: '1px solid rgba(217, 168, 42, 0.35)',
              paddingTop: 10,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span style={{ fontWeight: 600 }}>Total Tagihan</span>
            <strong style={{ fontSize: 19, color: '#8f6200' }}>{formatRupiah(total)}</strong>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 6 }}>
            Status pembayaran awal: <b>unpaid</b> (Pembayaran belum dilakukan)
          </div>
        </div>
      </div>
    </div>
  );
};
