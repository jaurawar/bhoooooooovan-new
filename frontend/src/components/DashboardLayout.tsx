import Link from 'next/link';
import styles from './DashboardLayout.module.css';

interface DashboardLayoutProps {
    role: 'seller' | 'admin';
    children: React.ReactNode;
}

export default function DashboardLayout({ role, children }: DashboardLayoutProps) {
    const menu = role === 'seller' ? [
        { label: 'Overview', href: '/seller' },
        { label: 'My Products', href: '/seller/products' },
        { label: 'Orders', href: '/seller/orders' },
        { label: 'Settings', href: '/seller/settings' },
    ] : [
        { label: 'Overview', href: '/admin' },
        { label: 'Seller Verification', href: '/admin/approvals' },
        { label: 'Global Settings', href: '/admin/settings' },
    ];

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.brand}>BhoovanMart <span className={styles.badge}>{role.toUpperCase()}</span></div>
                <nav className={styles.nav}>
                    {menu.map(item => (
                        <Link key={item.href} href={item.href} className={styles.navLink}>
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <div className={styles.logout}>
                    <Link href="/logout">Logout</Link>
                </div>
            </aside>
            <main className={styles.content}>
                {children}
            </main>
        </div>
    );
}
