import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Seller } from './seller.entity';
import { Category } from './category.entity';

@Entity()
export class Product {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column('text')
    description: string;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @Column()
    originState: string; // Critical for BhoovanMart

    @Column()
    originCity: string;

    @ManyToOne(() => Seller, (seller) => seller.products)
    seller: Seller;

    @ManyToOne(() => Category, (category) => category.products)
    category: Category;

    @Column('simple-array')
    images: string[];

    @Column({ default: true })
    inStock: boolean;
}
