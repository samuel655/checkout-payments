import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../../domain/entities/product.entity';
import type { ProductRepository } from '../../domain/ports/product-repository.port';
import { ProductOrmEntity } from './product.orm-entity';

@Injectable()
export class ProductRepositoryTypeOrm implements ProductRepository {
  constructor(
    @InjectRepository(ProductOrmEntity)
    private readonly ormRepository: Repository<ProductOrmEntity>,
  ) {}

  async findById(id: string): Promise<Product | null> {
    const record = await this.ormRepository.findOne({ where: { id } });
    if (!record) return null;
    return this.toDomain(record);
  }

  async findAll(): Promise<Product[]> {
    const records = await this.ormRepository.find();
    return records.map((record) => this.toDomain(record));
  }

  async save(product: Product): Promise<void> {
    await this.ormRepository.save({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.getStock(),
      imageUrl: product.imageUrl,
    });
  }

  private toDomain(record: ProductOrmEntity): Product {
    return Product.create({
      id: record.id,
      name: record.name,
      description: record.description,
      price: Number(record.price),
      stock: record.stock,
      imageUrl: record.imageUrl,
    });
  }
}
