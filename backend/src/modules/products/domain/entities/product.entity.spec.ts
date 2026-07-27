import { Product } from './product.entity';

describe('Product', () => {
  const buildProduct = (stock = 10) =>
    Product.create({
      id: 'prod-1',
      name: 'Test Product',
      description: 'A product for testing',
      price: 10000,
      stock,
      imageUrl: 'https://example.com/image.png',
    });

  describe('getStock', () => {
    it('should return the current stock', () => {
      const product = buildProduct(10);
      expect(product.getStock()).toBe(10);
    });
  });

  describe('hasEnoughStock', () => {
    it('should return true when stock is greater than requested quantity', () => {
      const product = buildProduct(10);
      expect(product.hasEnoughStock(5)).toBe(true);
    });

    it('should return true when stock equals requested quantity', () => {
      const product = buildProduct(5);
      expect(product.hasEnoughStock(5)).toBe(true);
    });

    it('should return false when stock is less than requested quantity', () => {
      const product = buildProduct(2);
      expect(product.hasEnoughStock(5)).toBe(false);
    });
  });

  describe('decreaseStock', () => {
    it('should decrease the stock by the given quantity', () => {
      const product = buildProduct(10);
      product.decreaseStock(3);
      expect(product.getStock()).toBe(7);
    });

    it('should throw an error when there is not enough stock', () => {
      const product = buildProduct(2);
      expect(() => product.decreaseStock(5)).toThrow(
        'Not enough stock available',
      );
    });

    it('should not modify stock when the operation throws', () => {
      const product = buildProduct(2);
      try {
        product.decreaseStock(5);
      } catch {
        // ignored
      }
      expect(product.getStock()).toBe(2);
    });
  });

  describe('create', () => {
    it('should create a product with all provided properties', () => {
      const product = Product.create({
        id: 'prod-2',
        name: 'Another Product',
        description: 'Description',
        price: 5000,
        stock: 20,
      });

      expect(product.id).toBe('prod-2');
      expect(product.name).toBe('Another Product');
      expect(product.description).toBe('Description');
      expect(product.price).toBe(5000);
      expect(product.getStock()).toBe(20);
      expect(product.imageUrl).toBeUndefined();
    });
  });
});
