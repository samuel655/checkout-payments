import { GetProductByIdUseCase } from './get-product-by-id.use-case';
import { Product } from '../../../domain/entities/product.entity';
import type { ProductRepository } from '../../../domain/ports/product-repository.port';

describe('GetProductByIdUseCase', () => {
  let useCase: GetProductByIdUseCase;
  let repository: jest.Mocked<ProductRepository>;

  beforeEach(() => {
    repository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      save: jest.fn(),
    };
    useCase = new GetProductByIdUseCase(repository);
  });

  it('should return a successful Result when the product exists', async () => {
    const product = Product.create({
      id: 'prod-1',
      name: 'Product 1',
      description: 'Desc',
      price: 1000,
      stock: 5,
    });
    repository.findById.mockResolvedValue(product);

    const result = await useCase.execute({ id: 'prod-1' });

    expect(result.isSuccess).toBe(true);
    expect(result.value).toEqual(product);
    expect(repository.findById).toHaveBeenCalledWith('prod-1');
  });

  it('should return a failed Result when the product does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    const result = await useCase.execute({ id: 'missing-id' });

    expect(result.isFailure).toBe(true);
    expect(result.error.message).toBe('Product missing-id not found');
  });
});
