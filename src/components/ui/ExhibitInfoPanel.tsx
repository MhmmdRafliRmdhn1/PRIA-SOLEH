import React from 'react';
import { BookOpen, Compass, Gem, Info, MapPin, Sparkles, X } from 'lucide-react';
import { FLOATING_ARTIFACTS, HERITAGE_GALLERY_ITEMS } from '../../data/galleryAndArtifacts';
import { museum, useMuseum } from '../../state/museumStore';
import { getGalleryArtworkDataUrl } from '../../utils/galleryArtworks';
import { soundManager } from '../../utils/sound';

export const ExhibitInfoPanel: React.FC = () => {
  const selectedGalleryId = useMuseum((s) => s.selectedGalleryId);
  const selectedArtifactId = useMuseum((s) => s.selectedArtifactId);

  if (!selectedGalleryId && !selectedArtifactId) return null;

  if (selectedGalleryId) {
    const item = HERITAGE_GALLERY_ITEMS.find((g) => g.id === selectedGalleryId);
    if (!item) return null;
    const imgUrl = getGalleryArtworkDataUrl(item.id);

    return (
      <aside
        className="floor-panel glass"
        role="dialog"
        aria-modal="false"
        aria-label={`Galeri ${item.title}`}
      >
        <div className="floor-panel__head">
          <div>
            <div className="floor-panel__eyebrow">
              <Sparkles size={13} /> GRAND HERITAGE GALLERY · {item.category.toUpperCase()}
            </div>
            <h2 className="floor-panel__title">{item.title}</h2>
            <p className="floor-panel__sub" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <MapPin size={13} /> {item.origin}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              soundManager.playUiClick();
              museum.closeGallery();
            }}
            aria-label="Close"
            title="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="exhibit-artwork-wrap">
          <img src={imgUrl} alt={item.title} className="exhibit-artwork-img" />
        </div>

        <div className="floor-panel__explore-list">
          <div className="floor-card">
            <div className="floor-card__label">
              <BookOpen size={14} color="#a8760b" /> Deskripsi Sejarah
            </div>
            <div className="floor-card__value">{item.history}</div>
          </div>

          <div className="floor-card">
            <div className="floor-card__label">
              <Sparkles size={14} color="#a8760b" /> Nilai Budaya
            </div>
            <div className="floor-card__value">{item.culturalValue}</div>
          </div>

          <div className="floor-card">
            <div className="floor-card__label">
              <Gem size={14} color="#a8760b" /> Keunikan
            </div>
            <div className="floor-card__value">{item.uniqueness}</div>
          </div>
        </div>

        <div className="floor-panel__actions">
          <button
            type="button"
            className="btn-gold"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => {
              soundManager.playUiClick();
              museum.closeGallery();
            }}
          >
            Close
          </button>
        </div>
      </aside>
    );
  }

  const artifact = FLOATING_ARTIFACTS.find((a) => a.id === selectedArtifactId);
  if (!artifact) return null;

  return (
    <aside
      className="floor-panel glass"
      role="dialog"
      aria-modal="false"
      aria-label={`Artefak ${artifact.name}`}
    >
      <div className="floor-panel__head">
        <div>
          <div className="floor-panel__eyebrow">
            <Sparkles size={13} /> FLOATING CULTURAL ARTIFACT
          </div>
          <h2 className="floor-panel__title">{artifact.name}</h2>
          <p className="floor-panel__sub" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={13} /> {artifact.origin}
          </p>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() => {
            soundManager.playUiClick();
            museum.closeArtifact();
          }}
          aria-label="Close"
          title="Close"
        >
          <X size={18} />
        </button>
      </div>

      <div className="floor-panel__explore-list">
        <div className="floor-card">
          <div className="floor-card__label">
            <BookOpen size={14} color="#a8760b" /> Sejarah Singkat
          </div>
          <div className="floor-card__value">{artifact.shortHistory}</div>
        </div>

        <div className="floor-card">
          <div className="floor-card__label">
            <Compass size={14} color="#a8760b" /> Fungsi &amp; Kegunaan
          </div>
          <div className="floor-card__value">{artifact.functionUse}</div>
        </div>

        <div className="floor-card">
          <div className="floor-card__label">
            <Sparkles size={14} color="#a8760b" /> Nilai Budaya
          </div>
          <div className="floor-card__value">{artifact.culturalValue}</div>
        </div>

        <div className="floor-card">
          <div className="floor-card__label">
            <Info size={14} color="#a8760b" /> Fakta Menarik
          </div>
          <div className="floor-card__value">{artifact.funFact}</div>
        </div>
      </div>

      <div className="floor-panel__actions">
        <button
          type="button"
          className="btn-gold"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => {
            soundManager.playUiClick();
            museum.closeArtifact();
          }}
        >
          Close
        </button>
      </div>
    </aside>
  );
};
