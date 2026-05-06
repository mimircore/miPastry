import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Footer.css';

const Footer = () => {
    const { user } = useAuth();
    return (
        <footer className="footer">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="footer-wave">
                <path d="M0,32L80,37.3C160,43,320,53,480,48C640,43,800,21,960,16C1120,11,1280,21,1360,26.7L1440,32L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z" />
            </svg>

            <div className="container footer-content">
                <div>
                    <h3 className="footer-brand">miPastry</h3>
                    <p className="footer-desc">
                        Indulge in our exquisite selection of fine pastries, thoughtfully crafted to bring comfort and joy.
                    </p>
                </div>

                <div>
                    <h4 className="footer-heading">Navigation</h4>
                    <ul className="footer-nav-list">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/catalog">Catalog</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to={user ? "/profile" : "/auth"}>Account</Link></li>
                        <li><Link to="/cart">Cart</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="footer-heading">Contact</h4>
                    <p className="footer-contact-text">
                        123 Vanilla Street<br />
                        Sweet City, SC 45678
                    </p>
                    <p className="footer-contact-text" style={{ marginBottom: 0 }}>
                        Email: hello@mipastry.com<br />
                        Phone: +1 234 567 8900
                    </p>
                </div>
            </div>

            <div className="container footer-bottom">
                © {new Date().getFullYear()} miPastry. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
