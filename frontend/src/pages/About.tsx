import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div style={{ backgroundColor: 'var(--bg-main)', minHeight: '100vh' }}>

            <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-3)', opacity: 0.35 }}>
                    <path d="M0,0 L1440,0 L1440,120 C1200,180 1080,80 720,140 C360,200 200,100 0,160 Z" />
                </svg>
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-2)', opacity: 0.50 }}>
                    <path d="M0,0 L1440,0 L1440,100 C1160,160 960,60 720,120 C480,180 240,80 0,140 Z" />
                </svg>
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-1)', opacity: 0.65 }}>
                    <path d="M0,0 L1440,0 L1440,80 C1200,140 900,40 720,100 C540,160 280,60 0,120 Z" />
                </svg>
                <div className="container" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 10 }}>
                    <span style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>
                        🍰 Our Story
                    </span>
                    <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', margin: 0, color: 'var(--text-main)' }}>About Us</h1>
                </div>
            </div>

            <div className="container" style={{ paddingTop: '60px', paddingBottom: '100px', maxWidth: '900px', margin: '0 auto' }}>

                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', marginBottom: '24px', color: 'var(--text-main)' }}>
                        Baked with love since 2148
                    </h2>
                    <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.8, maxWidth: '700px', margin: '0 auto' }}>
                        miPastry was born from a simple dream — to fill every table with warmth, sweetness, and the kind of pastries that make you close your eyes in pure joy. We handcraft every layer with thoughtfully sourced ingredients and a whole lot of heart.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '30px', marginBottom: '80px' }}>
                    {[
                        { emoji: '🌾', title: 'Organic Roots', desc: 'We partner with local farmers to source the finest flour, butter, and seasonal fruits that go into every bite.' },
                        { emoji: '👩‍🍳', title: 'Artisan Craft', desc: 'Our pastry chefs bring decades of combined experience and a passion for perfecting every swirl, drip, and layer.' },
                        { emoji: '💛', title: 'Made Daily', desc: 'Nothing sits on a shelf. Every cake, tart, and macaron is fresh-baked daily and delivered straight to you.' }
                    ].map((item, i) => (
                        <div key={i} style={{
                            backgroundColor: 'var(--bg-card)',
                            borderRadius: '24px',
                            padding: '36px 28px',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--accent-light)',
                            textAlign: 'center'
                        }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{item.emoji}</div>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--text-main)' }}>{item.title}</h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div style={{
                    backgroundColor: 'var(--bg-card)',
                    borderRadius: '28px',
                    padding: '50px 48px',
                    boxShadow: 'var(--shadow-md)',
                    border: '1px solid var(--accent-light)',
                    marginBottom: '60px'
                }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>How it all started</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '20px', fontSize: '1.05rem' }}>
                        It started in a small apartment kitchen in 2018, with just a hand mixer, a bag of almond flour, and an obsession with getting the perfect macaron shell. One batch led to another, friends raved, neighbours knocked at the door, and soon a small kitchen became a full bakery.
                    </p>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontSize: '1.05rem' }}>
                        Today, miPastry has grown into a celebrated artisan shop, but we've never lost that original spirit: making something truly beautiful to share.
                    </p>
                </div>

                <div style={{ textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '28px', fontSize: '1.1rem' }}>
                        Ready to taste the difference?
                    </p>
                    <Link to="/catalog" className="btn-primary" style={{ display: 'inline-flex', width: 'auto', padding: '16px 48px', fontSize: '1.1rem' }}>
                        Browse Our Menu
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default About;
