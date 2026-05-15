import React from 'react';
import { Product, StockStatus } from '../types';

interface Props {
  product: Product;
}

const stockConfig: Record<StockStatus, { label: string; className: string }> = {
  in_stock: { label: 'En stock', className: 'badge-green' },
  low_stock: { label: 'Stock faible', className: 'badge-yellow' },
  out_of_stock: { label: 'Rupture', className: 'badge-red' },
};

const categoryEmoji: Record<string, string> = {
  Electronics: '💻',
  Clothing: '👗',
  Food: '🍎',
  Books: '📚',
  Sports: '⚽',
  Home: '🏠',
  Beauty: '✨',
};

const ProductCard: React.FC<Props> = ({ product }) => {
  const stock = stockConfig[product.stock_status];
  const emoji = categoryEmoji[product.category] ?? '📦';

  return (
    <div className="product-card">
      <div className="card-header">
        <span className="category-emoji">{emoji}</span>
        <span className={`badge ${stock.className}`}>{stock.label}</span>
      </div>
      <div className="card-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="card-footer">
          <span className="product-category">{product.category}</span>
          <span className="product-price">${product.price.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
