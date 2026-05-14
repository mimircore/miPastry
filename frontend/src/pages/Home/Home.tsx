import { useState, useEffect } from 'react';
import Hero3D from '../../components/Hero3D/Hero3D';
import ProductList from '../../components/ProductList/ProductList';
import type { Product } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import { Sparkles, Leaf, Heart } from 'lucide-react';
import './Home.css';

const Home = () => {
    const [featured, setFeatured] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetch('http://localhost:5130/api/products')
            .then(res => {
                if (!res.ok) throw new Error('Ошибка сервера');
                return res.json();
            })
            .then((data: Product[]) => {
                setFeatured(data.slice(0, 4));
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching products', err);
                setError(err.message || 'Ошибка сети');
                setLoading(false);
            });
    }, []);

    return (
        <div className="home-container">
            <Hero3D />

            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: '100%', height: '80px', display: 'block', fill: '#fff', transform: 'translateY(1px)' }}>
                <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
            </svg>

            <section className="home-section-featured">
                <div className="container">
                    <div className="home-featured-header">
                        <div style={{ maxWidth: '600px' }}>
                            <span className="home-subtitle">Our Bestsellers</span>
                            <h2 className="home-title">Featured Pastries</h2>
                        </div>
                        <Link to="/catalog" className="btn-outline">
                            View Menu
                        </Link>
                    </div>

                    {error ? (
                        <div style={{ textAlign: 'center', padding: '60px', color: 'red' }}>Ошибка: {error}</div>
                    ) : loading ? (
                        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>Загрузка...</div>
                    ) : (
                        <ProductList products={featured} />
                    )}
                </div>
            </section>

            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: '100%', height: '80px', display: 'block', fill: 'var(--bg-card)', transform: 'rotate(180deg) translateY(-1px)', marginTop: '-1px' }}>
                <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
            </svg>

            <section className="home-section-features">
                <div className="container">
                    <div className="home-features-header">
                        <h2>Baked with Love</h2>
                        <p>We believe that every slice of cake and every pastry holds a little bit of magic. Here is why folks love miPastry.</p>
                    </div>

                    <div className="home-features-grid">
                        {[{ icon: <Leaf size={32} />, title: "100% Organic", desc: "Using only the finest natural ingredients." },
                        { icon: <Heart size={32} />, title: "Made with Love", desc: "Handcrafted daily by passionate pastry chefs." },
                        { icon: <Sparkles size={32} />, title: "Fresh Every Day", desc: "Straight from the oven to your table." }].map((feat, i) => (
                            <div key={i} className="home-feature-card">
                                <div className="home-feature-icon">
                                    {feat.icon}
                                </div>
                                <h3>{feat.title}</h3>
                                <p>{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
