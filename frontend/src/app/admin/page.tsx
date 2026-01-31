import DashboardLayout from '@/components/DashboardLayout';

export default function AdminDashboard() {
    return (
        <DashboardLayout role="admin">
            <h1 style={{ marginBottom: '2rem' }}>Admin Control Center</h1>

            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #eaeaea' }}>
                <h2>Pending Seller Verifications</h2>
                <p style={{ color: '#666', marginBottom: '1.5rem' }}>Verify GST details and Swadeshi compliance.</p>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid #eee' }}>
                            <th style={{ padding: '0.5rem' }}>Business Name</th>
                            <th style={{ padding: '0.5rem' }}>State</th>
                            <th style={{ padding: '0.5rem' }}>GST Number</th>
                            <th style={{ padding: '0.5rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style={{ padding: '0.75rem 0.5rem' }}>Kashmir Looms Pvt</td>
                            <td style={{ padding: '0.75rem 0.5rem' }}>J&K</td>
                            <td style={{ padding: '0.75rem 0.5rem' }}>01ABCDE1234F1Z5</td>
                            <td style={{ padding: '0.75rem 0.5rem' }}>
                                <button style={{ marginRight: '0.5rem', padding: '4px 12px', background: '#138808', color: 'white', border: 'none', borderRadius: '4px' }}>Approve</button>
                                <button style={{ padding: '4px 12px', background: '#d32f2f', color: 'white', border: 'none', borderRadius: '4px' }}>Reject</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}
