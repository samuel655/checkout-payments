import { Inject, Injectable } from '@nestjs/common';
import { Result } from '../../../../../shared/kernel/result';
import { DomainError } from '../../../../../shared/kernel/domain-error';
import { Product } from '../../../domain/entities/product.entity';
import type { ProductRepository } from '../../../domain/ports/product-repository.port';
import { PRODUCT_REPOSITORY } from '../../../domain/ports/product-repository.port';
import { GetProductByIdInput } from './get-product-by-id.input';

@Injectable()
export class GetProductByIdUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(
    input: GetProductByIdInput,
  ): Promise<Result<Product, DomainError>> {
    const product = await this.productRepository.findById(input.id);

    if (!product) {
      return Result.fail(new DomainError(`Product ${input.id} not found`));
    }

    return Result.ok(product);
  }
}
