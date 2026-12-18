import React, { useEffect, useState } from 'react';
import {
  HelpCircle,
  Keyboard,
  Smartphone,
  Volume2,
  VolumeX,
  Globe2,
  Sparkles,
  ShoppingCart,
  LogIn,
  LogOut,
  MessageSquare,
  Award,
  Play,
  Square,
  Store
} from 'lucide-react';
import { ISLANDS, ISLAND_ORDER } from '../../data/islands';
import { FLOATING_ARTIFACTS } from '../../data/galleryAndArtifacts';
import { museum, useMuseum } from '../../state/museumStore';
import { marketplace } from '../../state/marketplaceStore';
import { soundManager } from '../../utils/sound';
import { api } from '../../utils/api';
import { GuestbookModal } from './GuestbookModal';

export const HUD: React.FC = () => {
  const [muted, setMuted] = useState(soundManager.getMuted());
  const [help, setHelp] = useState(false);
  const [welcome, setWelcome] = useState<'on' | 'off' | 'gone'>('on');
  const nearby = useMuseum((s) => s.nearbyZone);
  const active = useMuseum((s) => s.activeZone);
  const target = useMuseum((s) => s.globeTarget);
  const isLoggedIn = useMuseum((s) => s.isLoggedIn);
  const userName = useMuseum((s) => s.userName);
  const cartCount = useMuseum((s) => s.cartCount);
  const nearKiosk = useMuseum((s) => s.nearKiosk);
  const nearbyArtifactId = useMuseum((s) => s.nearbyArtifactId);
  const selectedArtifactId = useMuseum((s) => s.selectedArtifactId);
  const visitedIslands = useMuseum((s) => s.visitedIslands);
  const tourActive = useMuseum((s) => s.tourActive);

  useEffect(() => {
    api.trackEvent('visit', 'museum');
    const a = window.setTimeout(() => setWelcome('off'), 9000);
    const b = window.setTimeout(() => setWelcome('gone'), 9700);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);

  useEffect(() => {
    if (!tourActive) return;
    let idx = 0;
    const runStep = () => {
      const id = ISLAND_ORDER[idx % ISLAND_ORDER.length];
      museum.setGlobeTarget(id);
      museum.openZone(id);
      idx += 1;
    };
    runStep();
    const timer = window.setInterval(runStep, 4500);
    return () => window.clearInterval(timer);
  }, [tourActive]);

  const toggleMute = () => {
    const m = soundManager.toggleMute();
    setMuted(m);
    if (!m) soundManager.playUiClick();
  };

  const nearbyName = nearby ? ISLANDS[nearby].name : null;

  return (
    <>
      <header className="hud-top">
        <div className="brand glass">
          <div className="brand__logo">🏛️</div>
          <div>
            <div className="brand__title">
              CULTURE<b>VERSE</b>
            </div>
            <div className="brand__sub">Future Heritage Museum · SDG 11.4</div>
          </div>
        </div>
        <div className="hud-actions">
          <button
            className="icon-btn"
            onClick={() => {
              soundManager.playUiClick();
              museum.openGuestbook();
            }}
            aria-label="Buku Tamu dan Statistik"
            title="Buku Tamu & Statistik"
          >
            <MessageSquare size={19} />
          </button>
          <button
            className="icon-btn"
            onClick={() => {
              soundManager.playUiClick();
              museum.showNotice(
                'Explore to Unlock: Kunjungi pulau & selesaikan eksplorasi provinsi di museum 3D untuk membuka Produk UMKM daerah.'
              );
            }}
            aria-label="Info Marketplace Explore to Unlock"
            title="Kunjungi provinsi di museum 3D untuk membuka Produk UMKM"
          >
            <Store size={19} />
          </button>
          <button
            className="icon-btn cart-btn"
            onClick={() => {
              soundManager.playUiClick();
              marketplace.open('cart');
            }}
            aria-label="Keranjang belanja"
            title="Keranjang"
          >
            <ShoppingCart size={19} />
            {isLoggedIn && cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          {isLoggedIn ? (
            <button
              className="chip-btn hud-user-btn"
              onClick={() => {
                soundManager.playUiClick();
                museum.logout();
              }}
              title="Keluar dari akun"
            >
              <span>{userName}</span>
              <LogOut size={15} />
            </button>
          ) : (
            <button
              className="chip-btn hud-user-btn"
              onClick={() => {
                soundManager.playUiClick();
                museum.setViewState('login');
              }}
            >
              <LogIn size={15} />
              <span>Login</span>
            </button>
          )}
          <button className="icon-btn" onClick={toggleMute} aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}>
            {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
          </button>
          <button
            className="icon-btn"
            onClick={() => {
              soundManager.playUiClick();
              setHelp(true);
            }}
            aria-label="Petunjuk kontrol"
          >
            <HelpCircle size={19} />
          </button>
        </div>
      </header>

      <div className={`globe-chip glass ${target && !active ? 'on' : ''}`} aria-live="polite">
        <Globe2 size={16} color="#a8760b" />
        <span className="globe-chip__dot" />
        <span>
          Globe menuju <b>{target ? ISLANDS[target].name : ''}</b>
        </span>
      </div>

      {nearbyName && !active && (
        <div
          className="prompt glass"
          onClick={() => {
            soundManager.playInteractChime();
            if (nearby) museum.openZone(nearby);
          }}
        >
          <span className="kbd" style={{ width: 32, height: 32, borderRadius: 12 }}>E</span>
          <div>
            <div className="prompt__t">Zona pameran</div>
            <div className="prompt__m">Jelajahi Pulau {nearbyName}</div>
          </div>
        </div>
      )}

      {!nearbyName && nearbyArtifactId && !selectedArtifactId && !active && (
        <div
          className="prompt glass"
          onClick={() => {
            soundManager.playInteractChime();
            museum.selectArtifact(nearbyArtifactId);
          }}
        >
          <span className="kbd" style={{ width: 32, height: 32, borderRadius: 12 }}>E</span>
          <div>
            <div className="prompt__t">Artefak Budaya</div>
            <div className="prompt__m">
              {FLOATING_ARTIFACTS.find((a) => a.id === nearbyArtifactId)?.name}
            </div>
          </div>
        </div>
      )}

      {!nearbyName && !nearbyArtifactId && nearKiosk && !active && (
        <div
          className="prompt glass"
          onClick={() => {
            soundManager.playInteractChime();
            museum.openGuestbook();
          }}
        >
          <span className="kbd" style={{ width: 32, height: 32, borderRadius: 12 }}>
            <MessageSquare size={15} />
          </span>
          <div>
            <div className="prompt__t">Kios Plaza</div>
            <div className="prompt__m">Buka Buku Tamu &amp; Statistik Live</div>
          </div>
        </div>
      )}

      {/* Paspor Budaya & Tur Otomatis (kiri bawah) */}
      <div
        className="glass"
        style={{
          position: 'fixed',
          left: 18,
          bottom: 18,
          zIndex: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 12px',
          borderRadius: 16
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600 }}>
          <Award size={15} color="#a8760b" />
          <span>Paspor: {visitedIslands.length}/{ISLAND_ORDER.length}</span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {ISLAND_ORDER.map((id) => {
            const done = visitedIslands.includes(id);
            return (
              <span
                key={id}
                title={ISLANDS[id].name}
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: done ? '#d9a82a' : 'rgba(168,118,11,0.2)',
                  boxShadow: done ? '0 0 6px rgba(217,168,42,0.7)' : 'none',
                  transition: 'all 0.25s ease'
                }}
              />
            );
          })}
        </div>
        <button
          type="button"
          className="chip-btn"
          style={{ padding: '4px 10px', fontSize: 12 }}
          onClick={() => {
            soundManager.playUiClick();
            const next = !tourActive;
            museum.setTourActive(next);
            if (!next) museum.closeZone();
          }}
        >
          {tourActive ? <Square size={12} /> : <Play size={12} />}
          <span>{tourActive ? 'Stop Tur' : 'Tur Otomatis'}</span>
        </button>
      </div>

      {welcome !== 'gone' && !active && (
        <div className={`toast glass ${welcome === 'off' ? 'off' : ''}`}>
          <Sparkles size={15} color="#d9a82a" style={{ verticalAlign: '-2px' }} /> Selamat datang di <b>CultureVerse</b>. Berjalanlah menuju salah satu
          dari lima pulau. Globe di atas aula akan berputar mengikuti arah Anda.
        </div>
      )}

      <div className="hint glass hidden-mobile">
        <span className="kbd">Shift</span> lari
      </div>

      {help && (
        <div className="modal-bg" role="dialog" aria-modal="true" onClick={() => setHelp(false)}>
          <div className="modal glass" onClick={(e) => e.stopPropagation()}>
            <h3>Panduan Menjelajah</h3>
            <div className="helpgrid">
              <div className="helpbox">
                <h4><Keyboard size={16} /> Desktop</h4>
                <ul>
                  <li><b>W A S D</b> / panah: berjalan</li>
                  <li><b>Shift</b>: berlari</li>
                  <li><b>Drag mouse</b>: memutar kamera</li>
                  <li><b>E</b>: membuka zona pulau</li>
                  <li><b>Esc</b>: menutup panel</li>
                </ul>
              </div>
              <div className="helpbox">
                <h4><Smartphone size={16} /> Mobile</h4>
                <ul>
                  <li><b>Joystick</b> kiri: berjalan (dorong penuh = lari)</li>
                  <li><b>Geser</b> sisi kanan: kamera</li>
                  <li><b>Tombol E</b>: muncul di dekat zona</li>
                </ul>
              </div>
            </div>
            <button
              className="btn-gold"
              style={{ width: '100%' }}
              onClick={() => {
                soundManager.playUiClick();
                setHelp(false);
              }}
            >
              Mulai Menjelajah
            </button>
          </div>
        </div>
      )}
      <GuestbookModal />
    </>
  );
};
