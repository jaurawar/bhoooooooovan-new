import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { User, UserRole } from './entities/user.entity';
import { Seller } from './entities/seller.entity';
import { Product } from './entities/product.entity';
import { Category } from './entities/category.entity';
import { DataSource } from 'typeorm';

async function bootstrap() {
    const app = await NestFactory.createContext(AppModule);
    const dataSource = app.get(DataSource);

    console.log('Seeding data...');

    // Repositories
    const userRepo = dataSource.getRepository(User);
    const sellerRepo = dataSource.getRepository(Seller);
    const productRepo = dataSource.getRepository(Product);
    const categoryRepo = dataSource.getRepository(Category);

    // 1. Create Admin
    const admin = userRepo.create({
        email: 'admin@bhoovan.com',
        passwordHash: 'hashed_password_here', // In real app, use bcrypt
        fullName: 'Bhoovan Admin',
        role: UserRole.ADMIN,
    });
    await userRepo.save(admin);

    // 2. Create Seller User
    const sellerUser = userRepo.create({
        email: 'weaver@kashmir.com',
        passwordHash: 'hashed_password_here',
        fullName: 'Rahim Weaver',
        role: UserRole.SELLER,
    });
    await userRepo.save(sellerUser);

    // 3. Create Seller Profile
    const sellerProfile = sellerRepo.create({
        user: sellerUser,
        businessName: 'Kashmir Looms Heritage',
        gstNumber: '01ABCDE1234F1Z5',
        isVerified: true,
        swadeshiScore: 98,
        state: 'Jammu & Kashmir',
        story: 'We have been weaving Pashmina since 1950, preserving the ancient Mughal techniques...',
    });
    await sellerRepo.save(sellerProfile);

    // 4. Create Categories
    const apparel = await categoryRepo.save(categoryRepo.create({ name: 'Apparel', description: 'Clothing' }));
    const decor = await categoryRepo.save(categoryRepo.create({ name: 'Home Decor', description: 'For your home' }));

    // 5. Create Products
    await productRepo.save(productRepo.create({
        name: 'Handwoven Pashmina Shawl',
        description: '100% authentic Pashmina wool, hand-embroidered over 3 months.',
        price: 15000,
        originState: 'Jammu & Kashmir',
        originCity: 'Srinagar',
        seller: sellerProfile,
        category: apparel,
        images: ['/placeholder.jpg'],
        inStock: true,
    }));

    console.log('Seeding complete!');
    await app.close();
}

bootstrap();
