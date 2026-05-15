import React from 'react';
import { useProductStore } from '../store/productStore';

const Pagination: React.FC = () => {
  const { response, filters, setPage } = useProductStore();
  if (!response) return null;

  const { meta } = response;
  if (meta.totalPages <= 1) return null;

  const pages = Array.from({ length: meta.totalPages }, (_, i) => i + 1);
  // Show max 7 page buttons
  const visible = pages.filter(
    (p) =>
      p === 1 ||
      p === meta.totalPages ||
      Math.abs(p - meta.page) <= 2,
  );

  return (
    <div className="pagination">
      <button
        className="page-btn"
        disabled={!meta.hasPreviousPage}
        onClick={() => setPage(meta.page - 1)}
      >
        ← Précédent
      </button>

      <div className="page-numbers">
        {visible.reduce<(number | 'ellipsis')[]>((acc, page, idx) => {
          if (idx > 0 && page - (visible[idx - 1] as number) > 1) {
            acc.push('ellipsis');
          }
          acc.push(page);
          return acc;
        }, []).map((item, idx) =>
          item === 'ellipsis' ? (
            <span key={`ellipsis-${idx}`} className="page-ellipsis">…</span>
          ) : (
            <button
              key={item}
              className={`page-num ${item === meta.page ? 'active' : ''}`}
              onClick={() => setPage(item)}
            >
              {item}
            </button>
          ),
        )}
      </div>

      <button
        className="page-btn"
        disabled={!meta.hasNextPage}
        onClick={() => setPage(meta.page + 1)}
      >
        Suivant →
      </button>
    </div>
  );
};

export default Pagination;
