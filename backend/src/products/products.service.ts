import { Injectable } from '@nestjs/common';
import { Product } from './product.entity';
import { GetProductsDto } from './dto/get-products.dto';
import { CacheService } from './cache.service';
import { PRODUCTS_DATA } from './products.data';

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

@Injectable()
export class ProductsService {
  private readonly products: Product[] = PRODUCTS_DATA;

  constructor(private readonly cacheService: CacheService) {}

  findAll(dto: GetProductsDto): PaginatedResponse<Product> {
    const { page = 1, limit = 10, category, stock_status } = dto;

    // Build cache key from query params
    const cacheKey = this.cacheService.buildKey({ page, limit, category, stock_status });
    const cached = this.cacheService.get<PaginatedResponse<Product>>(cacheKey);
    if (cached) {
      return cached;
    }

    // Apply filters
    let filtered = [...this.products];

    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (stock_status) {
      filtered = filtered.filter((p) => p.stock_status === stock_status);
    }

    // Pagination
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const data = filtered.slice(offset, offset + limit);

    const result: PaginatedResponse<Product> = {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };

    // Store in cache for 60 seconds
    this.cacheService.set(cacheKey, result);

    return result;
  }
}
