import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Footer = () => {
    const { user } = useAuth();
    return (
        <footer style={{
            position: 'relative',
            marginTop: '80px',
            backgroundColor: 'var(--accent-light-2)',
            color: 'var(--text-main)',
            padding: '60px 20px 40px',
            overflow: 'hidden'
        }}>
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ position: 'absolute', top: '-1px', left: 0, width: '100%', height: '60px', fill: 'var(--bg-main)' }}>
                <path d="M0,32L80,37.3C160,43,320,53,480,48C640,43,800,21,960,16C1120,11,1280,21,1360,26.7L1440,32L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z" />
            </svg>

            <div className="container" style={{
                position: 'relative',
                zIndex: 10,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '40px',
                paddingTop: '20px'
            }}>
                <div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', marginBottom: '20px' }}>miPastry</h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                        Indulge in our exquisite selection of fine pastries, thoughtfully crafted to bring comfort and joy.
                    </p>
                </div>

                <div>
                    <h4 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Navigation</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontWeight: 500 }}>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/catalog">Catalog</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to={user ? "/profile" : "/auth"}>Account</Link></li>
                        <li><Link to="/cart">Cart</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Contact</h4>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>
                        123 Vanilla Street<br />
                        Sweet City, SC 45678
                    </p>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Email: hello@mipastry.com<br />
                        Phone: +1 234 567 8900
                    </p>
                </div>
            </div>

            <div className="container" style={{
                marginTop: '60px',
                paddingTop: '30px',
                borderTop: '1px solid rgba(107, 68, 35, 0.1)',
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: '14px',
                fontWeight: 500
            }}>
                © {new Date().getFullYear()} miPastry. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
