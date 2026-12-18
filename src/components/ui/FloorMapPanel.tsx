import React, { useEffect, useState } from 'react';
import { Compass, Home, Music, Shirt, Sparkles, Utensils, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { FLOOR_REGIONS } from '../../data/floorMapRegions';
import { museum, useMuseum } from '../../state/museumStore';
import { soundManager } from '../../utils/sound';

export const FloorMapPanel: React.FC = () => {
  const selectedId = useMuseum((s) => s.selectedFloorRegion);
  const [exploringDetail, setExploringDetail] = useState(false);

  useEffect(() => {
    setExploringDetail(false);
  }, [selectedId]);

  if (!selectedId) return null;

  const region = FLOOR_REGIONS[selectedId];

  const handleClose = () => {
    soundManager.playUiClick();
    museum.closeFloorRegion();
  };

  const handleExplore = () => {
    soundManager.playInteractChime();
    if (region.islandZoneId) {
      const zoneId = region.islandZoneId;
      museum.closeFloorRegion();
      museum.setGlobeTarget(zoneId);
      museum.openZone(zoneId);
    } else {
      setExploringDetail((prev) => !prev);
    }
  };

  return (
    <aside
      className="floor-panel glass"
      role="dialog"
      aria-modal="false"
      aria-label={`Informasi Budaya ${region.name}`}
    >
      <div className="floor-panel__head">
        <div>
          <div className="floor-panel__eyebrow">
            <Sparkles size={13} /> INTERACTIVE NUSANTARA FLOOR MAP
          </div>
          <h2 className="floor-panel__title">{region.name.toUpperCase()}</h2>
          <p className="floor-panel__sub">{region.subtitle}</p>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={handleClose}
          aria-label="Close panel"
          title="Close"
        >
          <X size={18} />
        </button>
      </div>

      <p className="floor-panel__desc">{region.description}</p>

      {!exploringDetail ? (
        <div className="floor-panel__grid">
          <div className="floor-card">
            <div className="floor-card__label">
              <Home size={14} color="#a8760b" /> Rumah Adat
            </div>
            <div className="floor-card__value">{region.rumahAdat}</div>
          </div>

          <div className="floor-card">
            <div className="floor-card__label">
              <Music size={14} color="#a8760b" /> Tarian Tradisional
            </div>
            <div className="floor-card__value">{region.tarian}</div>
          </div>

          <div className="floor-card">
            <div className="floor-card__label">
              <Shirt size={14} color="#a8760b" /> Pakaian Adat
            </div>
            <div className="floor-card__value">{region.pakaianAdat}</div>
          </div>

          <div className="floor-card">
            <div className="floor-card__label">
              <Sparkles size={14} color="#a8760b" /> Budaya Khas
            </div>
            <div className="floor-card__value">{region.budaya}</div>
          </div>

          <div className="floor-card floor-card--full">
            <div className="floor-card__label">
              <Utensils size={14} color="#a8760b" /> Makanan Khas
            </div>
            <div className="floor-card__value">{region.makananKhas}</div>
          </div>
        </div>
      ) : (
        <div className="floor-panel__explore-list">
          {region.exploreHighlights.map((item) => (
            <div key={item.title} className="floor-card">
              <div className="floor-card__label" style={{ justifyContent: 'space-between' }}>
                <span>{item.category}</span>
              </div>
              <div className="floor-card__value" style={{ fontWeight: 700, marginBottom: 4 }}>
                {item.title}
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink-2)' }}>{item.detail}</div>
              {item.category === 'Kriya & UMKM' && (
                <button
                  type="button"
                  className="chip-btn"
                  style={{ marginTop: 8, padding: '5px 10px', fontSize: 12 }}
                  onClick={() => {
                    soundManager.playUiClick();
                    museum.addToCart(item.title);
                  }}
                >
                  <ShoppingBag size={13} /> Tambah ke Keranjang
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="floor-panel__actions">
        <button type="button" className="btn-gold" style={{ flex: 1, justifyContent: 'center' }} onClick={handleExplore}>
          <Compass size={16} />
          <span>{exploringDetail ? 'Kembali ke Ringkasan' : 'Explore Region'}</span>
          {!exploringDetail && <ArrowRight size={15} />}
        </button>
        <button type="button" className="btn-outline-glass" onClick={handleClose}>
          Close
        </button>
      </div>
    </aside>
  );
};
