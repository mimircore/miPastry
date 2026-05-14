import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductList from '../../components/ProductList/ProductList';
import FilterButtons from '../../components/FilterButtons/FilterButtons';
import type { Product } from '../../context/CartContext';
import './Catalog.css';

const Catalog = () => {
    const [searchParams] = useSearchParams();
    const initialSearch = searchParams.get('search') || '';

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        fetch('http://localhost:5130/api/products')
            .then(res => {
                if (!res.ok) throw new Error('Ошибка сервера при загрузке продуктов');
                return res.json();
            })
            .then((data: Product[]) => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching catalog', err);
                setError(err.message || 'Ошибка сети');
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
        <div className="catalog-container">

            <div className="catalog-hero">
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
                <div className="container catalog-hero-content">
                    <span className="catalog-subtitle">
                        🍰 Fresh Daily
                    </span>
                    <h1 className="catalog-title">Our Catalog</h1>
                </div>
            </div>

            <div className="container catalog-content">
                {initialSearch && (
                    <p style={{ marginBottom: '20px', color: 'var(--text-muted)' }}>
                        Showing results for: <strong>"{initialSearch}"</strong>
                    </p>
                )}

                {error ? (
                    <div style={{ textAlign: 'center', padding: '100px 0', color: 'red' }}>Ошибка: {error}</div>
                ) : loading ? (
                    <div style={{ textAlign: 'center', padding: '100px 0' }}>Загрузка продуктов...</div>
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
