import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { GetProductsUseCase } from '../../application/use-cases/get-products/get-products.use-case';
import { GetProductByIdUseCase } from '../../application/use-cases/get-product-by-id/get-product-by-id.use-case';
import { ProductResponseDto } from '../dtos/product-response.dto';

@Controller('products')
export class ProductController {
  constructor(
    private readonly getProductsUseCase: GetProductsUseCase,
    private readonly getProductByIdUseCase: GetProductByIdUseCase,
  ) {}

  @Get()
  async findAll(): Promise<ProductResponseDto[]> {
    const result = await this.getProductsUseCase.execute();

    if (result.isFailure) {
      throw new NotFoundException(result.error.message);
    }

    return result.value.map((product) =>
      ProductResponseDto.fromDomain(product),
    );
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ProductResponseDto> {
    const result = await this.getProductByIdUseCase.execute({ id });

    if (result.isFailure) {
      throw new NotFoundException(result.error.message);
    }

    return ProductResponseDto.fromDomain(result.value);
  }
}
