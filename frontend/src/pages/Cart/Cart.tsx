import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductList from '../../components/ProductList/ProductList';
import type { Product } from '../../context/CartContext';
import './Cart.css';

const Cart = () => {
    const { items, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [similarProducts, setSimilarProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch('http://localhost:5130/api/products')
            .then(res => res.json())
            .then((data: Product[]) => {
                const sorted = data.sort((a, b) => b.likes - a.likes).slice(0, 4);
                setSimilarProducts(sorted);
            })
            .catch(err => console.error('Error fetching similar products', err));
    }, []);

    const handleCheckout = () => {
        if (!user) {
            navigate('/auth');
        } else {
            setShowPaymentModal(true);
        }
    };

    return (
        <div className="cart-container">

            <div className="cart-hero">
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
                <div className="container cart-hero-content">
                    <span className="cart-subtitle">🛒 Your Selection</span>
                    <h1 className="cart-title">Shopping Cart</h1>
                </div>
            </div>

            <div className="container cart-content">

                <div className="cart-layout">
                    <div className="cart-items-section">
                        {items.length === 0 ? (
                            <p className="text-muted" style={{ fontSize: '1.1rem' }}>Your cart is empty. Time to add some sweetness!</p>
                        ) : (
                            <div className="cart-item-list">
                                {items.map(item => (
                                    <div key={item.id} className="cart-item-card">
                                        <img 
                                            src={item.image} 
                                            alt={item.name} 
                                            className="cart-item-img"
                                            onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1551106652-a5bcf4b29ce6?auto=format&fit=crop&q=80&w=200'; }}
                                        />
                                        <div className="cart-item-info">
                                            <h3 className="cart-item-name">{item.name}</h3>
                                            <p className="cart-item-price">${item.price.toFixed(2)}</p>
                                        </div>

                                        <div className="cart-qty-controls">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="cart-qty-btn"
                                            >-</button>
                                            <span className="cart-qty-value">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="cart-qty-btn"
                                            >+</button>
                                        </div>

                                        <button onClick={() => removeFromCart(item.id)} className="cart-remove-btn">
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="cart-summary">
                        <h3 className="cart-summary-title">Order Summary</h3>
                        <div className="cart-summary-row">
                            <span>Subtotal</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="cart-summary-row">
                            <span>Delivery</span>
                            <span>$5.00</span>
                        </div>
                        <hr className="cart-summary-divider" />
                        <div className="cart-summary-total">
                            <span>Total</span>
                            <span className="cart-summary-total-val">${(totalPrice > 0 ? totalPrice + 5 : 0).toFixed(2)}</span>
                        </div>
                        <button className="btn-primary" disabled={totalPrice === 0} onClick={handleCheckout}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>

                <div style={{ marginTop: '80px' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>You Might Also Like</h2>
                    {similarProducts.length > 0 && <ProductList products={similarProducts} />}
                </div>

                {showPaymentModal && (
                    <div className="payment-modal-overlay">
                        <div className="payment-modal-content">
                            <h2 style={{ marginBottom: '20px' }}>Select Payment Method</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <button className="btn-primary" onClick={async () => {
                                    try {
                                        await fetch('http://localhost:5130/api/user/orders', {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({ email: user?.email, items, total: totalPrice + 5, date: new Date().toISOString() })
                                        });
                                        alert('Card payment processed! Order saved.');
                                        clearCart();
                                        setShowPaymentModal(false);
                                    } catch (e) { console.error(e) }
                                }}>
                                    Pay with Card
                                </button>
                                <button className="btn-primary" style={{ backgroundColor: 'var(--text-main)' }} onClick={async () => {
                                    try {
                                        await fetch('http://localhost:5130/api/user/orders', {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({ email: user?.email, items, total: totalPrice + 5, date: new Date().toISOString() })
                                        });
                                        alert('Please proceed to our location to pay with cash. Order saved locally.');
                                        clearCart();
                                        setShowPaymentModal(false);
                                    } catch (e) { console.error(e) }
                                }}>
                                    Pay with Cash
                                </button>
                                <button style={{ marginTop: '10px', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setShowPaymentModal(false)}>
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
