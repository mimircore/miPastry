import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductList from '../components/ProductList';
import FilterButtons from '../components/FilterButtons';
import type { Product } from '../context/CartContext';

const Catalog = () => {
    const [searchParams] = useSearchParams();
    const initialSearch = searchParams.get('search') || '';

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        fetch('http://localhost:5000/api/products')
            .then(res => res.json())
            .then((data: Product[]) => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching catalog', err);
                setLoading(false);
            });
    }, []);

    const categories = Array.from(new Set(products.map(p => p.category)));

    const filteredProducts = products.filter(p => {
        const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
        const matchesSearch = p.name.toLowerCase().includes(initialSearch.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div style={{ backgroundColor: 'var(--bg-main)', minHeight: '100vh' }}>

            <div style={{ position: 'relative', height: '200px', overflow: 'hidden', marginBottom: '0' }}>
                <svg viewBox="0 0 1440 200" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-4)', opacity: 0.30 }}>
                    <path d="M0,0 L1440,0 L1440,140 Q1080,200 720,160 Q360,120 0,180 Z" />
                </svg>
                <svg viewBox="0 0 1440 200" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-3)', opacity: 0.45 }}>
                    <path d="M0,0 L1440,0 L1440,120 Q1100,180 720,140 Q340,100 0,160 Z" />
                </svg>
                <svg viewBox="0 0 1440 200" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-2)', opacity: 0.55 }}>
                    <path d="M0,0 L1440,0 L1440,100 Q1080,160 720,120 Q360,80 0,140 Z" />
                </svg>
                <svg viewBox="0 0 1440 200" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-1)', opacity: 0.70 }}>
                    <path d="M0,0 L1440,0 L1440,80 Q1080,140 720,100 Q360,60 0,120 Z" />
                </svg>
                <div className="container" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 10 }}>
                    <span style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>
                        🍰 Fresh Daily
                    </span>
                    <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: 0, color: 'var(--text-main)' }}>Our Catalog</h1>
                </div>
            </div>

            <div className="container" style={{ paddingTop: '40px', paddingBottom: '80px' }}>
                {initialSearch && (
                    <p style={{ marginBottom: '20px', color: 'var(--text-muted)' }}>
                        Showing results for: <strong>"{initialSearch}"</strong>
                    </p>
                )}

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '100px 0' }}>Baking products...</div>
                ) : (
                    <>
                        <FilterButtons
                            categories={categories}
                            activeCategory={activeCategory}
                            onSelect={setActiveCategory}
                        />
                        <ProductList products={filteredProducts} />
                    </>
                )}
            </div>
        </div>
    );
};

export default Catalog;
