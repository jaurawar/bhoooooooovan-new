import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Seller } from './entities/seller.entity';
import { Product } from './entities/product.entity';
import { Category } from './entities/category.entity';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'postgres',
            url: process.env.DATABASE_URL || 'postgres://admin:password@localhost:5432/bhoovanmart',
            entities: [User, Seller, Product, Category],
            synchronize: true, // Auto-create tables (dev only)
            ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
        }),
    ],
    controllers: [],
    providers: [],
})
export class AppModule { }
