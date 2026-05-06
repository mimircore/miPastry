import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { ShoppingCart, User, LogOut } from 'lucide-react';
import SearchBar from '../SearchBar/SearchBar';
import './Header.css';

const Header = () => {
    const { totalItems } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="header-glass">
            <div className="header-content">
                <Link to="/" className="header-logo">
                    miPastry
                </Link>

                <div className="header-nav">
                    <div className="header-search">
                        <SearchBar />
                    </div>
                    <Link to="/" className="header-link">Home</Link>
                    <Link to="/catalog" className="header-link">Catalog</Link>
                    <Link to="/about" className="header-link">About</Link>

                    {user?.role === 'admin' && <Link to="/admin" className="header-link-admin">Admin</Link>}

                    <Link to="/cart" className="header-cart-wrapper">
                        <ShoppingCart size={24} />
                        {totalItems > 0 && (
                            <span className="cart-badge">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="header-user-actions">
                            <Link to="/profile" className="header-icon-btn"><User size={24} /></Link>
                            <button onClick={handleLogout} title="Logout" className="header-icon-btn"><LogOut size={24} /></button>
                        </div>
                    ) : (
                        <Link to="/auth" className="header-icon-btn"><User size={24} /></Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
