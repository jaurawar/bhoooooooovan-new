import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { Product } from './product.entity';

@Entity()
export class Seller {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @OneToOne(() => User, (user) => user.sellerProfile)
    @JoinColumn()
    user: User;

    @Column()
    businessName: string;

    @Column({ unique: true })
    gstNumber: string;

    @Column({ default: false })
    isVerified: boolean;

    @Column({ default: 0 })
    swadeshiScore: number; // 0-100 score based on authenticity

    @Column()
    state: string; // State of operation

    @Column('text')
    story: string; // Maker's story

    @OneToMany(() => Product, (product) => product.seller)
    products: Product[];
}
