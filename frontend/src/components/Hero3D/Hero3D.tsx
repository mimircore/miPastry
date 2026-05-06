import heroCake from '../../assets/hero-cake.png';
import './Hero3D.css';

const Hero3D = () => {
    return (
        <section className="hero-section">
            <div className="hero-bg-waves">

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hero-wave hero-wave-4">
                    <path d="M900,0 C780,0 660,120 560,250 C420,440 310,640 200,900 L1440,900 L1440,0 Z" />
                </svg>

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hero-wave hero-wave-3">
                    <path d="M960,0 C840,40 720,200 630,340 C490,560 370,720 270,900 L1440,900 L1440,0 Z" />
                </svg>

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hero-wave hero-wave-2">
                    <path d="M1020,0 C900,60 790,260 700,420 C570,620 450,780 360,900 L1440,900 L1440,0 Z" />
                </svg>

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hero-wave hero-wave-1">
                    <path d="M1100,0 C990,80 900,300 820,480 C700,700 590,830 490,900 L1440,900 L1440,0 Z" />
                </svg>

                <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hero-wave hero-wave-top">
                    <path d="M1220,0 C1120,100 1050,360 990,560 C900,780 820,880 750,900 L1440,900 L1440,0 Z" />
                </svg>
            </div>

            <div className="hero-bg-particles">
                <div className="hero-particle hero-particle-1" />
                <div className="hero-particle hero-particle-2" />
                <div className="hero-particle hero-particle-3" />
                <div className="hero-particle hero-particle-4" />
                <svg width="80" height="40" viewBox="0 0 80 40" className="hero-svg-1">
                    <path d="M0,20 Q20,0 40,20 Q60,40 80,20" fill="none" stroke="var(--wave-4)" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <svg width="60" height="30" viewBox="0 0 60 30" className="hero-svg-2">
                    <path d="M0,15 Q15,0 30,15 Q45,30 60,15" fill="none" stroke="var(--accent-warm)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
            </div>

            <div className="container hero-content">
                <div className="hero-text-col fade-in">
                    <span className="hero-badge">
                        Artisan Pastry Shop
                    </span>
                    <h1 className="hero-title">
                        Beautiful&nbsp;&amp;<br />
                        <span className="hero-title-accent">pastry</span> cakes.
                    </h1>
                    <p className="hero-desc">
                        Handcrafted with love and the finest ingredients. Every bite tells a story of warmth, tradition, and pure delight.
                    </p>
                    <div className="hero-actions">
                        <button onClick={() => window.location.href = '/catalog'} className="btn-primary hero-btn-primary">
                            Browse Menu
                        </button>
                        <button onClick={() => window.location.href = '/about'} className="btn-outline hero-btn-outline">
                            Our Story
                        </button>
                    </div>
                </div>

                <div className="hero-img-col fade-in">
                    <img
                        src={heroCake}
                        alt="miPastry Signature Cake"
                        className="hero-img"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero3D;
