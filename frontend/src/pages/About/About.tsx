import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
    return (
        <div className="about-page">

            <div className="about-hero">
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="about-wave about-wave-1">
                    <path d="M0,0 L1440,0 L1440,120 C1200,180 1080,80 720,140 C360,200 200,100 0,160 Z" />
                </svg>
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="about-wave about-wave-2">
                    <path d="M0,0 L1440,0 L1440,100 C1160,160 960,60 720,120 C480,180 240,80 0,140 Z" />
                </svg>
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="about-wave about-wave-3">
                    <path d="M0,0 L1440,0 L1440,80 C1200,140 900,40 720,100 C540,160 280,60 0,120 Z" />
                </svg>
                <div className="container about-title-wrapper">
                    <span className="about-subtitle">
                        🍰 Our Story
                    </span>
                    <h1 className="about-title">About Us</h1>
                </div>
            </div>

            <div className="container about-content">

                <div className="about-header-text">
                    <h2 className="about-header-title">
                        Baked with love since 2148
                    </h2>
                    <p className="about-header-desc">
                        miPastry was born from a simple dream — to fill every table with warmth, sweetness, and the kind of pastries that make you close your eyes in pure joy. We handcraft every layer with thoughtfully sourced ingredients and a whole lot of heart.
                    </p>
                </div>

                <div className="about-features-grid">
                    {[
                        { emoji: '🌾', title: 'Organic Roots', desc: 'We partner with local farmers to source the finest flour, butter, and seasonal fruits that go into every bite.' },
                        { emoji: '👩‍🍳', title: 'Artisan Craft', desc: 'Our pastry chefs bring decades of combined experience and a passion for perfecting every swirl, drip, and layer.' },
                        { emoji: '💛', title: 'Made Daily', desc: 'Nothing sits on a shelf. Every cake, tart, and macaron is fresh-baked daily and delivered straight to you.' }
                    ].map((item, i) => (
                        <div key={i} className="about-feature-card">
                            <div className="about-feature-emoji">{item.emoji}</div>
                            <h3 className="about-feature-title">{item.title}</h3>
                            <p className="about-feature-desc">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="about-history-card">
                    <h2 className="about-history-title">How it all started</h2>
                    <p className="about-history-text">
                        It started in a small apartment kitchen in 2018, with just a hand mixer, a bag of almond flour, and an obsession with getting the perfect macaron shell. One batch led to another, friends raved, neighbours knocked at the door, and soon a small kitchen became a full bakery.
                    </p>
                    <p className="about-history-text" style={{ marginBottom: 0 }}>
                        Today, miPastry has grown into a celebrated artisan shop, but we've never lost that original spirit: making something truly beautiful to share.
                    </p>
                </div>

                <div className="about-cta">
                    <p className="about-cta-text">
                        Ready to taste the difference?
                    </p>
                    <Link to="/catalog" className="btn-primary about-cta-btn">
                        Browse Our Menu
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default About;
