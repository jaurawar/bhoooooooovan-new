import { Entity, PrimaryGeneratedColumn, Column, OneToMany, Tree, TreeChildren, TreeParent } from 'typeorm';
import { Product } from './product.entity';

@Entity()
@Tree("closure-table")
export class Category {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ nullable: true })
    description: string;

    @TreeChildren()
    children: Category[];

    @TreeParent()
    parent: Category;

    @OneToMany(() => Product, (product) => product.category)
    products: Product[];
}
