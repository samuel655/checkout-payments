import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { ProductOrmEntity } from '../../../modules/products/infrastructure/repositories/product.orm-entity';
import { seedProducts } from './products.seed';

config();

const dataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [ProductOrmEntity],
});

async function run() {
  await dataSource.initialize();
  await seedProducts(dataSource);
  await dataSource.destroy();
}

run()
  .then(() => console.log('Seed completed.'))
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
