import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Trash2, Tag, MapPin, Phone, CreditCard, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductList from '../../components/ProductList/ProductList';
import type { ProductDto } from '../../api/types';
import { api } from '../../api/client';
import './Cart.css';

const Cart = () => {
    const { items, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [similarProducts, setSimilarProducts] = useState<ProductDto[]>([]);
    
    // Promo state
    const [promoInput, setPromoInput] = useState('');
    const [promoApplied, setPromoApplied] = useState(false);
    const [promoError, setPromoError] = useState('');

    // Checkout Form state
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [name, setName] = useState(user?.username || '');
    const [paymentMethod, setPaymentMethod] = useState('card');

    useEffect(() => {
        api.getProducts()
            .then(data => {
                const sorted = [...data].sort((a, b) => b.likes - a.likes).slice(0, 4);
                setSimilarProducts(sorted);
            })
            .catch(err => console.error('Error fetching similar products', err));
    }, []);

    const handleApplyPromo = () => {
        if (promoInput.trim().toUpperCase() === 'WELCOME10') {
            setPromoApplied(true);
            setPromoError('');
            setPromoInput('');
        } else {
            setPromoError('Invalid or expired promo code.');
        }
    };

    const handleRemovePromo = () => {
        setPromoApplied(false);
    };

    const handleCheckout = () => {
        if (!user) {
            navigate('/auth');
        } else {
            setShowPaymentModal(true);
        }
    };

    const placeOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        try {
            await api.createOrder({
                userId: user.id,
                promotionId: promoApplied ? 1 : null, // 1 is WELCOME10 in backend
                paymentMethod: paymentMethod,
                items: items.map(it => ({ productId: it.id, quantity: it.quantity })),
            });
            alert(`Order placed successfully! It will be delivered to ${address}.`);
            clearCart();
            setShowPaymentModal(false);
        } catch (err) {
            console.error(err);
            alert(`Failed to place order: ${(err as Error).message}`);
        }
    };

    const subtotal = totalPrice;
    const discount = promoApplied ? subtotal * 0.10 : 0;
    const delivery = 5.00;
    const finalTotal = subtotal > 0 ? (subtotal - discount + delivery) : 0;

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
                        
                        <div className="cart-promo-section" style={{ marginBottom: '20px' }}>
                            {!promoApplied ? (
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <input 
                                        type="text" 
                                        className="form-input" 
                                        placeholder="Promo Code" 
                                        value={promoInput}
                                        onChange={(e) => setPromoInput(e.target.value)}
                                        style={{ margin: 0 }}
                                    />
                                    <button className="btn-primary" style={{ padding: '0 15px' }} onClick={handleApplyPromo}>Apply</button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(76, 175, 80, 0.1)', padding: '10px', borderRadius: '8px', border: '1px solid #4CAF50' }}>
                                    <span style={{ color: '#4CAF50', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}><Tag size={16}/> WELCOME10 Applied!</span>
                                    <button onClick={handleRemovePromo} style={{ background: 'none', border: 'none', color: '#f44336', cursor: 'pointer', fontSize: '0.9rem' }}>Remove</button>
                                </div>
                            )}
                            {promoError && <p style={{ color: '#f44336', fontSize: '0.85rem', marginTop: '5px' }}>{promoError}</p>}
                        </div>

                        <div className="cart-summary-row">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        {promoApplied && (
                            <div className="cart-summary-row" style={{ color: '#4CAF50' }}>
                                <span>Discount (10%)</span>
                                <span>-${discount.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="cart-summary-row">
                            <span>Delivery</span>
                            <span>${delivery.toFixed(2)}</span>
                        </div>
                        <hr className="cart-summary-divider" />
                        <div className="cart-summary-total">
                            <span>Total</span>
                            <span className="cart-summary-total-val">${finalTotal.toFixed(2)}</span>
                        </div>
                        <button className="btn-primary" disabled={subtotal === 0} onClick={handleCheckout} style={{ marginTop: '20px' }}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>

                <div style={{ marginTop: '80px' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>You Might Also Like</h2>
                    {similarProducts.length > 0 && <ProductList products={similarProducts} />}
                </div>

                {showPaymentModal && (
                    <div className="payment-modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                        <div className="payment-modal-content" style={{ background: 'var(--bg-card)', padding: '40px', borderRadius: '24px', width: '100%', maxWidth: '500px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
                            <h2 style={{ marginBottom: '25px', textAlign: 'center', fontSize: '1.8rem', color: 'var(--text-main)' }}>Complete Your Order</h2>
                            
                            <form onSubmit={placeOrder} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                
                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 600, color: 'var(--text-main)' }}><UserIcon size={16}/> Full Name</label>
                                    <input type="text" className="form-input" required value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" />
                                </div>
                                
                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 600, color: 'var(--text-main)' }}><MapPin size={16}/> Delivery Address</label>
                                    <input type="text" className="form-input" required value={address} onChange={e => setAddress(e.target.value)} placeholder="123 Pastry Lane, Sweet City" />
                                </div>

                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 600, color: 'var(--text-main)' }}><Phone size={16}/> Phone Number</label>
                                    <input type="tel" className="form-input" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" />
                                </div>

                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontWeight: 600, color: 'var(--text-main)' }}><CreditCard size={16}/> Payment Method</label>
                                    <div style={{ display: 'flex', gap: '15px' }}>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', background: paymentMethod === 'card' ? 'var(--accent-primary)' : 'var(--bg-main)', color: paymentMethod === 'card' ? '#fff' : 'var(--text-main)', padding: '10px 20px', borderRadius: '8px', border: '1px solid', borderColor: paymentMethod === 'card' ? 'var(--accent-primary)' : 'rgba(0,0,0,0.1)', transition: 'all 0.2s', flex: 1, justifyContent: 'center', fontWeight: 600 }}>
                                            <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} style={{ display: 'none' }} />
                                            Credit Card
                                        </label>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', background: paymentMethod === 'cash' ? 'var(--accent-primary)' : 'var(--bg-main)', color: paymentMethod === 'cash' ? '#fff' : 'var(--text-main)', padding: '10px 20px', borderRadius: '8px', border: '1px solid', borderColor: paymentMethod === 'cash' ? 'var(--accent-primary)' : 'rgba(0,0,0,0.1)', transition: 'all 0.2s', flex: 1, justifyContent: 'center', fontWeight: 600 }}>
                                            <input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} style={{ display: 'none' }} />
                                            Cash on Delivery
                                        </label>
                                    </div>
                                </div>

                                <div style={{ marginTop: '10px', background: 'rgba(215, 169, 140, 0.1)', padding: '15px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>Total to Pay:</span>
                                    <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-primary)' }}>${finalTotal.toFixed(2)}</span>
                                </div>

                                <div style={{ display: 'flex', gap: '15px', marginTop: '15px' }}>
                                    <button type="button" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--text-muted)', color: 'var(--text-main)', flex: 1 }} onClick={() => setShowPaymentModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-primary" style={{ flex: 2 }}>
                                        Confirm & Pay
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
