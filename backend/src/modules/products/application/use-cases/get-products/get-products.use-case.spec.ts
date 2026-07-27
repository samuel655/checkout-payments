import { GetProductsUseCase } from './get-products.use-case';
import { Product } from '../../../domain/entities/product.entity';
import type { ProductRepository } from '../../../domain/ports/product-repository.port';

describe('GetProductsUseCase', () => {
  let useCase: GetProductsUseCase;
  let repository: jest.Mocked<ProductRepository>;

  beforeEach(() => {
    repository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      save: jest.fn(),
    };
    useCase = new GetProductsUseCase(repository);
  });

  it('should return a successful Result with the list of products', async () => {
    const products = [
      Product.create({
        id: '1',
        name: 'Product 1',
        description: 'Desc',
        price: 1000,
        stock: 5,
      }),
    ];
    repository.findAll.mockResolvedValue(products);

    const result = await useCase.execute();

    expect(result.isSuccess).toBe(true);
    expect(result.value).toEqual(products);
    expect(repository.findAll).toHaveBeenCalledTimes(1);
  });

  it('should return a failed Result when the repository throws', async () => {
    repository.findAll.mockRejectedValue(new Error('DB connection lost'));

    const result = await useCase.execute();

    expect(result.isFailure).toBe(true);
    expect(result.error.message).toBe(
      'Failed to retrieve products: DB connection lost',
    );
  });
});
