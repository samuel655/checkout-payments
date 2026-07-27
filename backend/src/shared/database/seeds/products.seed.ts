import { DataSource } from 'typeorm';
import { ProductOrmEntity } from '../../../modules/products/infrastructure/repositories/product.orm-entity';

export async function seedProducts(dataSource: DataSource): Promise<void> {
  const repository = dataSource.getRepository(ProductOrmEntity);

  const count = await repository.count();
  if (count > 0) {
    console.log('Products already seeded, skipping.');
    return;
  }

  const products = [
    {
      name: 'Wireless Headphones',
      description: 'Over-ear wireless headphones with noise cancellation.',
      price: 249900,
      stock: 15,
      imageUrl: 'https://picsum.photos/seed/headphones/400/400',
    },
    {
      name: 'Mechanical Keyboard',
      description: 'RGB mechanical keyboard with hot-swappable switches.',
      price: 389900,
      stock: 8,
      imageUrl: 'https://picsum.photos/seed/keyboard/400/400',
    },
    {
      name: 'Smartwatch',
      description: 'Fitness smartwatch with heart rate monitor and GPS.',
      price: 599900,
      stock: 5,
      imageUrl: 'https://picsum.photos/seed/smartwatch/400/400',
    },
    {
      name: 'Portable Speaker',
      description: 'Waterproof Bluetooth speaker with 20-hour battery life.',
      price: 179900,
      stock: 20,
      imageUrl: 'https://picsum.photos/seed/speaker/400/400',
    },
    {
      name: 'Laptop Backpack',
      description: 'Water-resistant backpack with padded laptop compartment.',
      price: 129900,
      stock: 12,
      imageUrl: 'https://picsum.photos/seed/backpack/400/400',
    },
  ];

  await repository.save(products);
  console.log(`Seeded ${products.length} products.`);
}
