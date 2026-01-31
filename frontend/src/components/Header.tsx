import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    BhoovanMart
                </Link>
                <nav className={styles.nav}>
                    <Link href="/categories" className={styles.navLink}>Categories</Link>
                    <Link href="/sellers" className={styles.navLink}>Makers</Link>
                    <Link href="/about" className={styles.navLink}>Our Story</Link>
                </nav>
                <div className={styles.actions}>
                    <Link href="/login" className={styles.actionBtn}>Login</Link>
                    <Link href="/cart" className={styles.cartBtn}>Cart (0)</Link>
                </div>
            </div>
        </header>
    );
}
