import React, { useEffect } from 'react';
import { useProductStore } from './store/productStore';
import ProductCard from './components/ProductCard';
import FiltersBar from './components/FiltersBar';
import Pagination from './components/Pagination';
import './App.css';

function App() {
  const { response, loading, error, fetchProducts, filters } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">EdPulse <span className="logo-accent">Products</span></span>
          </div>
          {response && (
            <div className="header-meta">
              <span>{response.meta.total} produit{response.meta.total !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>
      </header>

      {/* Filters */}
      <div className="filters-wrapper">
        <FiltersBar />
      </div>

      {/* Content */}
      <main className="main-content">
        {loading && (
          <div className="state-box">
            <div className="spinner" />
            <p>Chargement des produits…</p>
          </div>
        )}

        {error && !loading && (
          <div className="state-box error-box">
            <span className="error-icon">⚠️</span>
            <p>Erreur : {error}</p>
            <button className="retry-btn" onClick={fetchProducts}>Réessayer</button>
          </div>
        )}

        {!loading && !error && response && (
          <>
            {response.data.length === 0 ? (
              <div className="state-box">
                <span style={{ fontSize: '3rem' }}>🔍</span>
                <p>Aucun produit trouvé pour ces filtres.</p>
              </div>
            ) : (
              <>
                <div className="results-info">
                  Page {filters.page} / {response.meta.totalPages} —{' '}
                  {response.data.length} produits affichés sur {response.meta.total}
                </div>
                <div className="product-grid">
                  {response.data.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </main>

      {/* Pagination */}
      {!loading && !error && <Pagination />}

      {/* Footer */}
      <footer className="app-footer">
        <p>Edpulse Group · Test Technique Développeur Full Stack Senior</p>
      </footer>
    </div>
  );
}

export default App;
