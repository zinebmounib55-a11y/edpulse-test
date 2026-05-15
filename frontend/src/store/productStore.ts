import { create } from 'zustand';
import { Filters, ProductsResponse, Category, StockStatus } from '../types';
 
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface ProductStore {
  response: ProductsResponse | null;
  filters: Filters;
  loading: boolean;
  error: string | null;

  setPage: (page: number) => void;
  setCategory: (category: Category | '') => void;
  setStockStatus: (status: StockStatus | '') => void;
  setLimit: (limit: number) => void;
  fetchProducts: () => Promise<void>;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  response: null,
  filters: { page: 1, limit: 10, category: '', stock_status: '' },
  loading: false,
  error: null,

  setPage: (page) => {
    set((s) => ({ filters: { ...s.filters, page } }));
    get().fetchProducts();
  },

  setCategory: (category) => {
    set((s) => ({ filters: { ...s.filters, category, page: 1 } }));
    get().fetchProducts();
  },

  setStockStatus: (stock_status) => {
    set((s) => ({ filters: { ...s.filters, stock_status, page: 1 } }));
    get().fetchProducts();
  },

  setLimit: (limit) => {
    set((s) => ({ filters: { ...s.filters, limit, page: 1 } }));
    get().fetchProducts();
  },

  fetchProducts: async () => {
    const { filters } = get();
    set({ loading: true, error: null });

    const params = new URLSearchParams();
    params.append('page', String(filters.page));
    params.append('limit', String(filters.limit));
    if (filters.category) params.append('category', filters.category);
    if (filters.stock_status) params.append('stock_status', filters.stock_status);

    try {
      const res = await fetch(`${API_BASE}/products?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data: ProductsResponse = await res.json();
      set({ response: data, loading: false });
    } catch (err) {
      set({ error: (err as Error).message, loading: false });
    }
  },
}));
