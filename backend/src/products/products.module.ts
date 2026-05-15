import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { CacheService } from './cache.service';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, CacheService],
})
export class ProductsModule {}
