import heroCake from '../assets/hero-cake.png';

const Hero3D = () => {
    return (
        <section style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            minHeight: '88vh',
            backgroundColor: 'var(--bg-main)',
            overflow: 'hidden',
            padding: '60px 0'
        }}>
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-4)', opacity: 0.35 }}>
                    <path d="M900,0 C780,0 660,120 560,250 C420,440 310,640 200,900 L1440,900 L1440,0 Z" />
                </svg>

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-3)', opacity: 0.55 }}>
                    <path d="M960,0 C840,40 720,200 630,340 C490,560 370,720 270,900 L1440,900 L1440,0 Z" />
                </svg>

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-2)', opacity: 0.65 }}>
                    <path d="M1020,0 C900,60 790,260 700,420 C570,620 450,780 360,900 L1440,900 L1440,0 Z" />
                </svg>

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-1)', opacity: 0.80 }}>
                    <path d="M1100,0 C990,80 900,300 820,480 C700,700 590,830 490,900 L1440,900 L1440,0 Z" />
                </svg>

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: '#FFFAF5', opacity: 0.90 }}>
                    <path d="M1220,0 C1120,100 1050,360 990,560 C900,780 820,880 750,900 L1440,900 L1440,0 Z" />
                </svg>
            </div>

            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
                <div style={{
                    position: 'absolute', top: '15%', left: '10%',
                    width: '10px', height: '10px', borderRadius: '50%',
                    background: 'var(--wave-3)', opacity: 0.6,
                    animation: 'float 7s ease-in-out infinite'
                }} />
                <div style={{
                    position: 'absolute', top: '70%', left: '6%',
                    width: '6px', height: '6px', borderRadius: '50%',
                    background: 'var(--wave-4)', opacity: 0.5,
                    animation: 'float 9s ease-in-out infinite 1s'
                }} />
                <div style={{
                    position: 'absolute', top: '30%', left: '20%',
                    width: '14px', height: '14px', borderRadius: '50%',
                    background: 'var(--accent-warm)', opacity: 0.3,
                    animation: 'float 11s ease-in-out infinite 2s'
                }} />
                <div style={{
                    position: 'absolute', top: '55%', right: '38%',
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: 'var(--wave-2)', opacity: 0.45,
                    animation: 'float 8s ease-in-out infinite 3s'
                }} />
                <svg width="80" height="40" viewBox="0 0 80 40"
                    style={{ position: 'absolute', top: '22%', left: '35%', opacity: 0.18, animation: 'float 10s ease-in-out infinite 1.5s' }}>
                    <path d="M0,20 Q20,0 40,20 Q60,40 80,20" fill="none" stroke="var(--wave-4)" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <svg width="60" height="30" viewBox="0 0 60 30"
                    style={{ position: 'absolute', bottom: '20%', left: '28%', opacity: 0.15, animation: 'float 12s ease-in-out infinite 0.5s' }}>
                    <path d="M0,15 Q15,0 30,15 Q45,30 60,15" fill="none" stroke="var(--accent-warm)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
            </div>

            <div className="container" style={{
                position: 'relative',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap-reverse',
                gap: '40px',
                width: '100%'
            }}>
                <div style={{ flex: '1 1 400px', paddingRight: '40px' }} className="fade-in">
                    <span style={{
                        display: 'inline-block',
                        color: 'var(--accent-primary)',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        marginBottom: '16px',
                        background: 'rgba(201, 121, 58, 0.10)',
                        padding: '6px 14px',
                        borderRadius: '20px'
                    }}>
                        Artisan Pastry Shop
                    </span>
                    <h1 style={{
                        fontSize: 'clamp(3.2rem, 5.5vw, 5.2rem)',
                        lineHeight: '1.08',
                        marginBottom: '24px',
                        color: 'var(--text-main)',
                        letterSpacing: '-1px'
                    }}>
                        Beautiful&nbsp;&amp;<br />
                        <span style={{ color: 'var(--accent-primary)' }}>pastry</span> cakes.
                    </h1>
                    <p style={{
                        fontSize: '1.15rem',
                        color: 'var(--text-muted)',
                        marginBottom: '44px',
                        maxWidth: '480px',
                        lineHeight: '1.7',
                        fontWeight: 400
                    }}>
                        Handcrafted with love and the finest ingredients. Every bite tells a story of warmth, tradition, and pure delight.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                        <button onClick={() => window.location.href = '/catalog'} className="btn-primary" style={{ width: 'auto', padding: '16px 42px', fontSize: '1.1rem' }}>
                            Browse Menu
                        </button>
                        <button onClick={() => window.location.href = '/about'} className="btn-outline" style={{ padding: '16px 36px', fontSize: '1.1rem' }}>
                            Our Story
                        </button>
                    </div>
                </div>

                <div style={{ flex: '1 1 450px', display: 'flex', justifyContent: 'center', alignItems: 'center' }} className="fade-in">
                    <img
                        src={heroCake}
                        alt="miPastry Signature Cake"
                        style={{
                            width: '100%',
                            maxWidth: '680px',
                            height: 'auto',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0px 40px 28px rgba(180, 100, 30, 0.20)) drop-shadow(0px 10px 18px rgba(180, 100, 30, 0.10))',
                            transformOrigin: 'center bottom'
                        }}
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero3D;
