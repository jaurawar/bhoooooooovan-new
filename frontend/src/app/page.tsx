import Header from '@/components/Header';
import IndiaMap from '@/components/IndiaMap';

export default function Home() {
    return (
        <main>
            <Header />
            <div style={{ padding: '0 20px' }}>
                <section style={{
                    textAlign: 'center',
                    padding: '6rem 0 4rem',
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: 800,
                        letterSpacing: '-2px',
                        marginBottom: '1.5rem',
                        background: 'linear-gradient(to right, #FF9933, #138808)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        India's Soul, Digitalized.
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: '#666', lineHeight: 1.6 }}>
                        The only marketplace where <strong>Origin</strong> matters more than Price.
                        Discover authentic products directly from the hands that make them.
                    </p>
                </section>

                <IndiaMap />
            </div>
        </main>
    )
}
