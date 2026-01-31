import Header from '@/components/Header';
import styles from './StatePage.module.css';

export default function StatePage({ params }: { params: { stateName: string } }) {
    const stateName = params.stateName.replace(/-/g, ' ');

    // Mock Data for now
    const products = [
        { id: 1, name: 'Handwoven Shawl', price: 2500, maker: 'Ramesh Weavers', image: '/placeholder.jpg' },
        { id: 2, name: 'Clay Pottery', price: 450, maker: 'Terra Arts', image: '/placeholder.jpg' },
        { id: 3, name: 'Organic Spices', price: 800, maker: 'Green Valley', image: '/placeholder.jpg' },
    ];

    return (
        <main className={styles.main}>
            <Header />

            <div className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.title}>{stateName}</h1>
                    <p className={styles.subtitle}>Discover the heritage and craftsmanship of {stateName}</p>
                </div>
            </div>

            <div className={styles.container}>
                <div className={styles.grid}>
                    {products.map((product) => (
                        <div key={product.id} className={styles.card}>
                            <div className={styles.imagePlaceholder} />
                            <div className={styles.info}>
                                <h3 className={styles.productName}>{product.name}</h3>
                                <p className={styles.maker}>by {product.maker}</p>
                                <div className={styles.meta}>
                                    <span className={styles.price}>₹{product.price}</span>
                                    <span className={styles.tag}>Authentic</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
