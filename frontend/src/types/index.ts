export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export type Category =
  | 'Electronics'
  | 'Clothing'
  | 'Food'
  | 'Books'
  | 'Sports'
  | 'Home'
  | 'Beauty';

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  stock_status: StockStatus;
  description: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ProductsResponse {
  data: Product[];
  meta: PaginationMeta;
}

export interface Filters {
  category?: Category | '';
  stock_status?: StockStatus | '';
  page: number;
  limit: number;
}
