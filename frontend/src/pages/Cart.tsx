import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductList from '../components/ProductList';
import type { Product } from '../context/CartContext';

const Cart = () => {
    const { items, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [similarProducts, setSimilarProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/products')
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
                    <span style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>🛒 Your Selection</span>
                    <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: 0, color: 'var(--text-main)' }}>Shopping Cart</h1>
                </div>
            </div>

            <div className="container" style={{ padding: '40px 20px 80px' }}>

                <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                    <div style={{ flex: '1 1 600px' }}>
                        {items.length === 0 ? (
                            <p className="text-muted" style={{ fontSize: '1.1rem' }}>Your cart is empty. Time to add some sweetness!</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {items.map(item => (
                                    <div key={item.id} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '20px',
                                        backgroundColor: 'var(--bg-card)',
                                        padding: '20px',
                                        borderRadius: '20px',
                                        boxShadow: 'var(--shadow-sm)',
                                        border: '1px solid var(--accent-light)'
                                    }}>
                                        <img 
                                            src={item.image} 
                                            alt={item.name} 
                                            style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '12px' }}
                                            onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1551106652-a5bcf4b29ce6?auto=format&fit=crop&q=80&w=200'; }}
                                        />
                                        <div style={{ flex: 1 }}>
                                            <h3 style={{ fontSize: '1.1rem', margin: '0 0 8px 0' }}>{item.name}</h3>
                                            <p style={{ color: 'var(--accent-primary)', fontWeight: 600, margin: 0 }}>${item.price.toFixed(2)}</p>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                style={{ width: '30px', height: '30px', borderRadius: '15px', backgroundColor: 'var(--bg-main)', border: '1px solid rgba(141,110,99,0.2)' }}
                                            >-</button>
                                            <span style={{ fontWeight: 600, width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                style={{ width: '30px', height: '30px', borderRadius: '15px', backgroundColor: 'var(--bg-main)', border: '1px solid rgba(141,110,99,0.2)' }}
                                            >+</button>
                                        </div>

                                        <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--heart-color)', marginLeft: '10px' }}>
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div style={{
                        flex: '1 1 300px',
                        backgroundColor: 'var(--bg-card)',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid var(--accent-light)',
                        position: 'sticky',
                        top: '100px'
                    }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Order Summary</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-muted)' }}>
                            <span>Subtotal</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-muted)' }}>
                            <span>Delivery</span>
                            <span>$5.00</span>
                        </div>
                        <hr style={{ border: 'none', borderTop: '1px solid rgba(141, 110, 99, 0.2)', margin: '20px 0' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', fontSize: '1.25rem', fontWeight: 700 }}>
                            <span>Total</span>
                            <span style={{ color: 'var(--accent-primary)' }}>${(totalPrice > 0 ? totalPrice + 5 : 0).toFixed(2)}</span>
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
                    <div style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000,
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div style={{
                            backgroundColor: 'var(--bg-card)', padding: '40px', borderRadius: '20px',
                            width: '90%', maxWidth: '400px', textAlign: 'center', boxShadow: 'var(--shadow-md)',
                            border: '1px solid var(--accent-light)'
                        }}>
                            <h2 style={{ marginBottom: '20px' }}>Select Payment Method</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <button className="btn-primary" onClick={async () => {
                                    try {
                                        await fetch('http://localhost:5000/api/user/orders', {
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
                                        await fetch('http://localhost:5000/api/user/orders', {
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
