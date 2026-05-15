import { Controller, Get, Query, UseFilters } from '@nestjs/common';
import { ProductsService } from './products.service';
import { GetProductsDto } from './dto/get-products.dto';
import { GlobalExceptionFilter } from './filters/http-exception.filter';

@Controller('products')
@UseFilters(GlobalExceptionFilter)
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(@Query() query: GetProductsDto) {
    return this.productsService.findAll(query);
  }
}
