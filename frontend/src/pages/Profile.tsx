import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User as UserIcon, Heart, Package } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import type { Product } from '../context/CartContext';

interface Order {
    id: string;
    items: { name: string; quantity: number; price: number; image?: string }[];
    total: number;
    date: string;
}

const Profile = () => {
    const { user, login } = useAuth();
    const [newNickname, setNewNickname] = useState(user?.nickname || '');
    const [message, setMessage] = useState('');
    const [activeTab, setActiveTab] = useState<'profile' | 'wishlist' | 'orders'>('profile');

    const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) return;

        const fetchProfileData = async () => {
            setLoading(true);
            try {
                const [profileRes, productsRes] = await Promise.all([
                    fetch(`http://localhost:5000/api/user/profile-data?email=${encodeURIComponent(user.email)}`),
                    fetch('http://localhost:5000/api/products')
                ]);
                const profileData = await profileRes.json();
                const allProducts: Product[] = await productsRes.json();

                const wishlisted = allProducts.filter(p => profileData.wishlist?.includes(p.id));
                setWishlistProducts(wishlisted);
                setOrders(profileData.orders || []);
            } catch (err) {
                console.error('Error fetching profile data', err);
            } finally {
                setLoading(false);
            }
        };

        fetchProfileData();
    }, [user, activeTab]);

    const handleUpdateNickname = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        try {
            const res = await fetch(`http://localhost:5000/api/user/profile`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user?.email, newNickname })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to update');

            login({ ...user!, nickname: data.nickname });
            setMessage('Nickname updated successfully!');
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
        <div style={{ backgroundColor: 'var(--bg-main)', minHeight: '100vh' }}>

            <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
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
                <div className="container" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 10 }}>
                    <span style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>👤 Your Account</span>
                    <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: 0, color: 'var(--text-main)' }}>My Profile</h1>
                </div>
            </div>

            <div className="container" style={{ padding: '40px 20px 80px', maxWidth: '1000px', margin: '0 auto' }}>

                <div style={{
                    backgroundColor: 'var(--bg-card)',
                    borderRadius: '20px',
                    padding: '40px',
                    boxShadow: 'var(--shadow-md)',
                    border: '1px solid var(--accent-light)',
                    display: 'flex',
                    gap: '30px',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    marginBottom: '40px'
                }}>
                    <div style={{
                        width: '100px',
                        height: '100px',
                        backgroundColor: 'var(--bg-main)',
                        borderRadius: '50px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '4px solid var(--accent-primary)',
                        flexShrink: 0
                    }}>
                        <UserIcon size={50} color="var(--text-main)" />
                    </div>
                    <div>
                        <h1 style={{ marginBottom: '4px', fontSize: '2rem' }}>{user.nickname || user.email.split('@')[0]}</h1>
                        <p style={{ color: 'var(--text-muted)', margin: 0 }}>{user.email}</p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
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
                    <div style={{
                        backgroundColor: 'var(--bg-card)',
                        borderRadius: '20px',
                        padding: '40px',
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid var(--accent-light)'
                    }}>
                        <h2 style={{ marginBottom: '25px' }}>Account Settings</h2>
                        <form onSubmit={handleUpdateNickname}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Nickname</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={newNickname}
                                    onChange={e => setNewNickname(e.target.value)}
                                    placeholder="Enter your new nickname"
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
                    </div>
                )}

                {activeTab === 'wishlist' && (
                    <div>
                        <h2 style={{ marginBottom: '25px' }}>My Wishlist</h2>
                        {loading ? (
                            <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
                        ) : wishlistProducts.length === 0 ? (
                            <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: '20px', padding: '40px', boxShadow: 'var(--shadow-md)', textAlign: 'center', border: '1px solid var(--accent-light)' }}>
                                <Heart size={48} color="var(--text-muted)" style={{ marginBottom: '15px', opacity: 0.4 }} />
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
                            <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: '20px', padding: '40px', boxShadow: 'var(--shadow-md)', textAlign: 'center', border: '1px solid var(--accent-light)' }}>
                                <Package size={48} color="var(--text-muted)" style={{ marginBottom: '15px', opacity: 0.4 }} />
                                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>No orders yet. Start shopping!</p>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {orders.slice().reverse().map(order => (
                                    <div key={order.id} style={{
                                        backgroundColor: 'var(--bg-card)',
                                        borderRadius: '20px',
                                        padding: '25px',
                                        boxShadow: 'var(--shadow-sm)',
                                        border: '1px solid var(--accent-light)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
                                            <div>
                                                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Order #{order.id.slice(-6)}</span>
                                                <span style={{ marginLeft: '15px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                                    {new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                                </span>
                                            </div>
                                            <span style={{ fontWeight: 700, color: 'var(--accent-primary)', fontSize: '1.1rem' }}>${order.total.toFixed(2)}</span>
                                        </div>
                                        <div style={{ borderTop: '1px solid rgba(141, 110, 99, 0.15)', paddingTop: '12px' }}>
                                            {order.items.map((item, idx) => (
                                                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: idx !== order.items.length - 1 ? '1px solid rgba(141, 110, 99, 0.08)' : 'none' }}>
                                                    {item.image ? (
                                                        <img src={item.image} alt={item.name} style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px' }} onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1551106652-a5bcf4b29ce6?auto=format&fit=crop&q=80&w=100'; }} />
                                                    ) : (
                                                        <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--bg-main)', borderRadius: '8px' }}></div>
                                                    )}
                                                    <div style={{ flex: 1 }}>
                                                        <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.95rem' }}>{item.name}</div>
                                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Qty: {item.quantity}</div>
                                                    </div>
                                                    <div style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>
                                                        ${(item.price * item.quantity).toFixed(2)}
                                                    </div>
                                                </div>
                                            ))}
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
