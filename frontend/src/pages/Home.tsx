import { useState, useEffect } from 'react';
import Hero3D from '../components/Hero3D';
import ProductList from '../components/ProductList';
import type { Product } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Sparkles, Leaf, Heart } from 'lucide-react';

const Home = () => {
    const [featured, setFeatured] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/products')
            .then(res => res.json())
            .then((data: Product[]) => {
                setFeatured(data.slice(0, 4));
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching products', err);
                setLoading(false);
            });
    }, []);

    return (
        <div style={{ backgroundColor: 'var(--bg-main)' }}>
            <Hero3D />

            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: '100%', height: '80px', display: 'block', fill: '#fff', transform: 'translateY(1px)' }}>
                <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
            </svg>

            <section style={{ backgroundColor: 'var(--bg-section)', paddingTop: '60px', paddingBottom: '100px' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '50px', flexWrap: 'wrap', gap: '20px' }}>
                        <div style={{ maxWidth: '600px' }}>
                            <span style={{ color: 'var(--accent-primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem', display: 'block', marginBottom: '8px' }}>Our Bestsellers</span>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: 0, lineHeight: 1.1 }}>Featured Pastries</h2>
                        </div>
                        <Link to="/catalog" className="btn-outline">
                            View Menu
                        </Link>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>Loading delicacies...</div>
                    ) : (
                        <ProductList products={featured} />
                    )}
                </div>
            </section>

            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: '100%', height: '80px', display: 'block', fill: 'var(--bg-card)', transform: 'rotate(180deg) translateY(-1px)', marginTop: '-1px' }}>
                <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
            </svg>

            <section style={{ backgroundColor: 'var(--bg-card)', padding: '60px 0 100px 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '60px', maxWidth: '700px', margin: '0 auto 60px' }}>
                        <h2 style={{ fontSize: '2.5rem' }}>Baked with Love</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>We believe that every slice of cake and every pastry holds a little bit of magic. Here is why folks love miPastry.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
                        {[{ icon: <Leaf size={32} />, title: "100% Organic", desc: "Using only the finest natural ingredients." },
                        { icon: <Heart size={32} />, title: "Made with Love", desc: "Handcrafted daily by passionate pastry chefs." },
                        { icon: <Sparkles size={32} />, title: "Fresh Every Day", desc: "Straight from the oven to your table." }].map((feat, i) => (
                            <div key={i} style={{ textAlign: 'center', padding: '30px', backgroundColor: '#fff', borderRadius: '24px', boxShadow: 'var(--shadow-sm)' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'rgba(193, 122, 74, 0.1)', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                                    {feat.icon}
                                </div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{feat.title}</h3>
                                <p style={{ color: 'var(--text-muted)' }}>{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
