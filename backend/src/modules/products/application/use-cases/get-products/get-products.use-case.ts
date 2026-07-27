import { Inject, Injectable } from '@nestjs/common';
import { PRODUCT_REPOSITORY } from '../../../domain/ports/product-repository.port';
import type { ProductRepository } from '../../../domain/ports/product-repository.port';
import { Result } from '../../../../../shared/kernel/result';
import { Product } from '../../../domain/entities/product.entity';
import { DomainError } from '../../../../../shared/kernel/domain-error';

@Injectable()
export class GetProductsUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(): Promise<Result<Product[]>> {
    try {
      const products = await this.productRepository.findAll();
      return Result.ok(products);
    } catch (error) {
      return Result.fail(
        new DomainError(
          `Failed to retrieve products: ${error instanceof Error ? error.message : 'unknown error'}`,
        ),
      );
    }
  }
}
