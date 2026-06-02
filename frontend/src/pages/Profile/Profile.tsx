import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User as UserIcon, Heart, Package } from 'lucide-react';
import ProductCard from '../../components/ProductCard/ProductCard';
import type { OrderDto, ProductDto } from '../../api/types';
import { api } from '../../api/client';
import { getWishlist } from '../../utils/wishlist';
import './Profile.css';

const Profile = () => {
    const { user, login } = useAuth();
    const [newUsername, setNewUsername] = useState(user?.username ?? '');
    const [message, setMessage] = useState('');
    const [activeTab, setActiveTab] = useState<'profile' | 'wishlist' | 'orders'>('profile');

    const [wishlistProducts, setWishlistProducts] = useState<ProductDto[]>([]);
    const [orders, setOrders] = useState<OrderDto[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchProfileData = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        try {
            const [allProducts, userOrders] = await Promise.all([
                api.getProducts(),
                api.getOrdersByUser(user.id),
            ]);

            const wishlistIds = new Set(getWishlist(user.email));
            setWishlistProducts(allProducts.filter(p => wishlistIds.has(p.id)));
            setOrders(userOrders);
        } catch (err) {
            console.error('Error fetching profile data', err);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchProfileData();
    }, [fetchProfileData, activeTab]);

    const handleUpdateUsername = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setMessage('');
        try {
            const updated = await api.updateUser(user.id, {
                email: user.email,
                username: newUsername,
                role: user.role,
            });
            login(updated);
            setMessage('Profile updated successfully!');
        } catch (err) {
            setMessage((err as Error).message);
        }
    };

    if (!user) return <div className="container" style={{ padding: '60px 20px' }}>Please log in to view your profile.</div>;

    const tabStyle = (tab: string) => ({
        padding: '12px 24px',
        fontSize: '1rem',
        fontWeight: 600 as const,
        border: 'none',
        background: activeTab === tab ? 'var(--accent-primary)' : 'transparent',
        color: activeTab === tab ? '#fff' : 'var(--text-muted)',
        borderRadius: '8px',
        cursor: 'pointer' as const,
        transition: 'all 0.2s ease'
    });

    return (
        <div className="profile-container">

            <div className="profile-hero">
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-4)', opacity: 0.28 }}>
                    <path d="M0,60 Q180,0 360,80 Q540,160 720,60 Q900,0 1080,80 Q1260,160 1440,60 L1440,0 L0,0 Z" />
                </svg>
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-3)', opacity: 0.40 }}>
                    <path d="M0,80 Q180,20 360,100 Q540,180 720,80 Q900,20 1080,100 Q1260,180 1440,80 L1440,0 L0,0 Z" />
                </svg>
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-2)', opacity: 0.55 }}>
                    <path d="M0,100 Q180,40 360,120 Q540,200 720,100 Q900,40 1080,120 Q1260,200 1440,100 L1440,0 L0,0 Z" />
                </svg>
                <svg viewBox="0 0 1440 180" preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', fill: 'var(--wave-1)', opacity: 0.70 }}>
                    <path d="M0,120 Q180,60 360,140 Q540,220 720,120 Q900,60 1080,140 Q1260,220 1440,120 L1440,0 L0,0 Z" />
                </svg>
                <div className="container profile-hero-content">
                    <span className="profile-subtitle">👤 Your Account</span>
                    <h1 className="profile-title">My Profile</h1>
                </div>
            </div>

            <div className="profile-content">

                <div className="profile-user-card">
                    <div className="profile-avatar">
                        <UserIcon size={50} color="var(--text-main)" />
                    </div>
                    <div>
                        <h1 className="profile-username">{user.username || user.email.split('@')[0]}</h1>
                        <p className="profile-email">{user.email}</p>
                    </div>
                </div>

                <div className="profile-tabs">
                    <button onClick={() => setActiveTab('profile')} style={tabStyle('profile')}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><UserIcon size={18} /> Settings</span>
                    </button>
                    <button onClick={() => setActiveTab('wishlist')} style={tabStyle('wishlist')}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Heart size={18} /> Wishlist</span>
                    </button>
                    <button onClick={() => setActiveTab('orders')} style={tabStyle('orders')}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Package size={18} /> Orders</span>
                    </button>
                </div>

                {activeTab === 'profile' && (
                    <div className="profile-section-card">
                        <h2 style={{ marginBottom: '25px' }}>Account Settings</h2>
                        <form onSubmit={handleUpdateUsername}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Username</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={newUsername}
                                    onChange={e => setNewUsername(e.target.value)}
                                    placeholder="Enter your new username"
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary" style={{ width: 'auto', padding: '12px 30px' }}>
                                Update Profile
                            </button>
                            {message && (
                                <p style={{ marginTop: '15px', color: message.includes('success') ? 'green' : 'var(--heart-color)', fontWeight: 600 }}>
                                    {message}
                                </p>
                            )}
                        </form>

                        <div style={{ marginTop: '40px', padding: '20px', background: 'rgba(215, 169, 140, 0.1)', borderRadius: '12px', border: '1px dashed var(--accent-primary)' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)', marginBottom: '10px' }}>
                                🎉 Your Rewards
                            </h3>
                            <p style={{ color: 'var(--text-main)', marginBottom: '15px' }}>Use the following promo code at checkout to get a 10% discount on your entire order!</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ padding: '10px 20px', background: '#fff', border: '1px solid var(--accent-primary)', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', letterSpacing: '2px', color: 'var(--text-main)', userSelect: 'all' }}>
                                    WELCOME10
                                </div>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Valid until Dec 31, 2026</span>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'wishlist' && (
                    <div>
                        <h2 style={{ marginBottom: '25px' }}>My Wishlist</h2>
                        {loading ? (
                            <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
                        ) : wishlistProducts.length === 0 ? (
                            <div className="profile-empty-state">
                                <Heart size={48} color="var(--text-muted)" style={{ marginBottom: '15px', opacity: 0.4, margin: '0 auto' }} />
                                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Your wishlist is empty. Like some pastries to add them here!</p>
                            </div>
                        ) : (
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                                gap: '30px'
                            }}>
                                {wishlistProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div>
                        <h2 style={{ marginBottom: '25px' }}>Order History</h2>
                        {loading ? (
                            <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
                        ) : orders.length === 0 ? (
                            <div className="profile-empty-state">
                                <Package size={48} color="var(--text-muted)" style={{ marginBottom: '15px', opacity: 0.4, margin: '0 auto' }} />
                                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>No orders yet. Start shopping!</p>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {orders.slice().reverse().map(order => (
                                    <div key={order.id} className="order-card">
                                        <div className="order-header">
                                            <div>
                                                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Order #{String(order.id).padStart(6, '0')}</span>
                                                <span style={{ marginLeft: '15px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                                    {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                                </span>
                                            </div>
                                            <span className="order-total">${order.total.toFixed(2)}</span>
                                        </div>
                                        {order.paymentMethod && (
                                            <div style={{ padding: '0 25px', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                <strong>Payment:</strong> <span style={{ textTransform: 'capitalize' }}>{order.paymentMethod}</span>
                                            </div>
                                        )}
                                        <div className="order-item-list">
                                            {order.items.map((item, idx) => (
                                                <div key={item.id} className="order-item" style={{ borderBottom: '1px solid rgba(141, 110, 99, 0.08)' }}>
                                                    <div className="order-item-placeholder"></div>
                                                    <div style={{ flex: 1 }}>
                                                        <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.95rem' }}>{item.product.name}</div>
                                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Qty: {item.quantity}</div>
                                                    </div>
                                                    <div style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>
                                                        ${(item.unitPrice * item.quantity).toFixed(2)}
                                                    </div>
                                                </div>
                                            ))}
                                            <div className="order-item" style={{ borderBottom: 'none' }}>
                                                <div className="order-item-placeholder" style={{ opacity: 0 }}></div>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.95rem' }}>Delivery Fee</div>
                                                </div>
                                                <div style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>
                                                    $5.00
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
