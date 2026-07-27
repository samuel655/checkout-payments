import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductController } from './infrastructure/controllers/product.controller';
import { ProductOrmEntity } from './infrastructure/repositories/product.orm-entity';
import { ProductRepositoryTypeOrm } from './infrastructure/repositories/product.repository.typeorm';
import { PRODUCT_REPOSITORY } from './domain/ports/product-repository.port';
import { GetProductsUseCase } from './application/use-cases/get-products/get-products.use-case';
import { GetProductByIdUseCase } from './application/use-cases/get-product-by-id/get-product-by-id.use-case';

@Module({
  imports: [TypeOrmModule.forFeature([ProductOrmEntity])],
  controllers: [ProductController],
  providers: [
    GetProductsUseCase,
    GetProductByIdUseCase,
    {
      provide: PRODUCT_REPOSITORY,
      useClass: ProductRepositoryTypeOrm,
    },
  ],
})
export class ProductsModule {}
