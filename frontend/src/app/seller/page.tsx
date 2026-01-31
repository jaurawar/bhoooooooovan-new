import DashboardLayout from '@/components/DashboardLayout';

export default function SellerDashboard() {
    return (
        <DashboardLayout role="seller">
            <h1 style={{ marginBottom: '2rem' }}>Seller Dashboard</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ padding: '1.5rem', background: 'white', borderRadius: '12px', border: '1px solid #eaeaea' }}>
                    <h3>Total Sales</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>₹45,200</p>
                </div>
                <div style={{ padding: '1.5rem', background: 'white', borderRadius: '12px', border: '1px solid #eaeaea' }}>
                    <h3>Active Products</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>12</p>
                </div>
                <div style={{ padding: '1.5rem', background: 'white', borderRadius: '12px', border: '1px solid #eaeaea' }}>
                    <h3>Swadeshi Score</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#138808' }}>92/100</p>
                </div>
            </div>

            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #eaeaea' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <h2>Recent Orders</h2>
                    <button style={{ padding: '0.5rem 1rem', background: '#FF9933', color: 'white', border: 'none', borderRadius: '6px' }}>View All</button>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid #eee' }}>
                            <th style={{ padding: '0.5rem' }}>Order ID</th>
                            <th style={{ padding: '0.5rem' }}>Customer</th>
                            <th style={{ padding: '0.5rem' }}>Item</th>
                            <th style={{ padding: '0.5rem' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style={{ padding: '0.75rem 0.5rem' }}>#ORD-001</td>
                            <td style={{ padding: '0.75rem 0.5rem' }}>Amit Sharma</td>
                            <td style={{ padding: '0.75rem 0.5rem' }}>Handloom Saree</td>
                            <td style={{ padding: '0.75rem 0.5rem', color: 'green' }}>Shipped</td>
                        </tr>
                        <tr>
                            <td style={{ padding: '0.75rem 0.5rem' }}>#ORD-002</td>
                            <td style={{ padding: '0.75rem 0.5rem' }}>Priya Singh</td>
                            <td style={{ padding: '0.75rem 0.5rem' }}>Madhubani Painting</td>
                            <td style={{ padding: '0.75rem 0.5rem', color: 'orange' }}>Processing</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}
