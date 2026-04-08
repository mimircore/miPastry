import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, User, LogOut } from 'lucide-react';

const Header = () => {
    const { totalItems } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header style={{
            position: 'sticky',
            top: 0,
            backgroundColor: 'rgba(255, 248, 240, 0.95)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            borderBottom: '1px solid var(--accent-light)',
            transition: 'background-color 0.3s ease'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '80px',
                gap: '20px'
            }}>
                <Link to="/" style={{
                    fontSize: '32px',
                    fontWeight: 800,
                    fontFamily: "'Playfair Display', serif",
                    color: 'var(--text-main)',
                    letterSpacing: '-0.5px'
                }}>
                    miPastry
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontWeight: 600, paddingRight: '8px' }}>
                    <Link to="/" style={{ color: 'var(--text-main)', transition: 'color 0.2s' }}>Home</Link>
                    <Link to="/catalog" style={{ color: 'var(--text-main)', transition: 'color 0.2s' }}>Catalog</Link>
                    <Link to="/about" style={{ color: 'var(--text-main)', transition: 'color 0.2s' }}>About</Link>

                    {user?.role === 'admin' && <Link to="/admin" style={{ color: 'var(--accent-primary)' }}>Admin</Link>}

                    <Link to="/cart" style={{ display: 'flex', alignItems: 'center', position: 'relative', color: 'var(--text-main)', marginLeft: '10px' }}>
                        <ShoppingCart size={24} />
                        {totalItems > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-6px',
                                right: '-10px',
                                backgroundColor: 'var(--heart-color)',
                                color: '#fff',
                                fontSize: '12px',
                                fontWeight: 'bold',
                                height: '20px',
                                minWidth: '20px',
                                borderRadius: '10px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '0 4px',
                                boxShadow: '0 2px 5px rgba(231, 76, 60, 0.4)'
                            }}>
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <Link to="/profile" style={{ color: 'var(--text-main)' }}><User size={24} /></Link>
                            <button onClick={handleLogout} title="Logout" style={{ color: 'var(--text-main)' }}><LogOut size={24} /></button>
                        </div>
                    ) : (
                        <Link to="/auth" style={{ color: 'var(--text-main)' }}><User size={24} /></Link>
                    )}
                </div>
            </div>
            <style>{`
                @media (max-width: 900px) {
                    .desktop-nav { display: none !important; }
                }
                @media (min-width: 901px) {
                    .desktop-nav { display: flex !important; }
                }
            `}</style>
        </header>
    );
};

export default Header;
