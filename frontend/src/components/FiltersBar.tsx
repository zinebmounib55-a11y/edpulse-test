import React from 'react';
import { useProductStore } from '../store/productStore';
import { Category, StockStatus } from '../types';

const CATEGORIES: Category[] = ['Electronics', 'Clothing', 'Food', 'Books', 'Sports', 'Home', 'Beauty'];
const STOCK_STATUSES: { value: StockStatus; label: string }[] = [
  { value: 'in_stock', label: '✅ En stock' },
  { value: 'low_stock', label: '⚠️ Stock faible' },
  { value: 'out_of_stock', label: '❌ Rupture' },
];

const FiltersBar: React.FC = () => {
  const { filters, setCategory, setStockStatus, setLimit } = useProductStore();

  return (
    <div className="filters-bar">
      <div className="filter-group">
        <label className="filter-label">Catégorie</label>
        <select
          className="filter-select"
          value={filters.category}
          onChange={(e) => setCategory(e.target.value as Category | '')}
        >
          <option value="">Toutes les catégories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Statut stock</label>
        <select
          className="filter-select"
          value={filters.stock_status}
          onChange={(e) => setStockStatus(e.target.value as StockStatus | '')}
        >
          <option value="">Tous les statuts</option>
          {STOCK_STATUSES.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Par page</label>
        <select
          className="filter-select"
          value={filters.limit}
          onChange={(e) => setLimit(Number(e.target.value))}
        >
          {[5, 10, 20].map((n) => (
            <option key={n} value={n}>{n} produits</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FiltersBar;
