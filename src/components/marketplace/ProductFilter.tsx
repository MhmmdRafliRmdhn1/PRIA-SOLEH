import React from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { marketplace, useMarketplace } from '../../state/marketplaceStore';

const REGIONS = ['all', 'Sumatra', 'Jawa', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Papua'];

export const ProductFilter: React.FC = () => {
  const categories = useMarketplace((s) => s.categories);
  const search = useMarketplace((s) => s.search);
  const categoryFilter = useMarketplace((s) => s.categoryFilter);
  const sourceFilter = useMarketplace((s) => s.sourceFilter);
  const regionFilter = useMarketplace((s) => s.regionFilter);
  const provinceFilter = useMarketplace((s) => s.provinceFilter);
  const artifactFilter = useMarketplace((s) => s.artifactFilter);

  const hasFilter =
    search !== '' ||
    categoryFilter !== 'all' ||
    sourceFilter !== 'all' ||
    regionFilter !== 'all' ||
    artifactFilter !== null;

  return (
    <div className="mp-filters">
      <div className="mp-search">
        <Search size={15} color="#8f6200" />
        <input
          type="text"
          value={search}
          onChange={(e) => marketplace.setFilter({ search: e.target.value })}
          placeholder="Cari batik, songket, miniatur, kopi..."
          aria-label="Cari produk marketplace"
        />
      </div>

      <select
        className="mp-select"
        value={categoryFilter}
        onChange={(e) => marketplace.setFilter({ categoryFilter: e.target.value })}
        aria-label="Filter kategori"
      >
        <option value="all">Semua Kategori</option>
        {categories.map((c) => (
          <option key={c.id} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>

      <select
        className="mp-select"
        value={sourceFilter}
        onChange={(e) =>
          marketplace.setFilter({ sourceFilter: e.target.value as 'all' | 'internal' | 'shopee' })
        }
        aria-label="Filter sumber produk"
      >
        <option value="all">Semua Sumber (Hybrid)</option>
        <option value="internal">CultureVerse Internal</option>
        <option value="shopee">Mitra Shopee</option>
      </select>

      {!provinceFilter && (
        <select
          className="mp-select"
          value={regionFilter}
          onChange={(e) => marketplace.setFilter({ regionFilter: e.target.value })}
          aria-label="Filter daerah"
        >
          <option value="all">Semua Daerah</option>
          {REGIONS.filter((r) => r !== 'all').map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      )}

      {hasFilter && (
        <button
          type="button"
          className="chip-btn"
          style={{ padding: '7px 11px', fontSize: 12 }}
          onClick={() => marketplace.clearFilters()}
          title="Reset filter"
        >
          <RotateCcw size={13} />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
};
