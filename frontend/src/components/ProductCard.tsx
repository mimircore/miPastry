import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(product.likes);

    const handleLike = async () => {
        if (!user) {
            alert('Please log in to like this pastry!');
            return;
        }

        try {
            await fetch('http://localhost:5000/api/user/wishlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user.email, productId: product.id })
            });

            if (liked) {
                setLiked(false);
                setLikesCount(prev => prev - 1);
            } else {
                setLiked(true);
                setLikesCount(prev => prev + 1);
            }
        } catch (err) {
            console.error('Error updating wishlist', err);
        }
    };

    return (
        <div className="fade-in" style={{
            backgroundColor: 'var(--bg-card)',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(107, 68, 35, 0.06)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            cursor: 'pointer',
            border: '2px solid transparent'
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(193, 122, 74, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(193, 122, 74, 0.1)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(107, 68, 35, 0.06)';
                e.currentTarget.style.borderColor = 'transparent';
            }}>

            <div style={{ width: '100%', height: '220px', overflow: 'hidden', backgroundColor: 'var(--bg-main)' }}>
                <img 
                    src={product.image} 
                    alt={product.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1551106652-a5bcf4b29ce6?auto=format&fit=crop&q=80&w=600'; }}
                />
            </div>

            <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700 }}>{product.name}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: 0 }}>
                            {product.category}
                        </p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                        <span style={{ fontWeight: 800, color: 'var(--accent-primary)', fontSize: '1.2rem' }}>
                            ${product.price.toFixed(2)}
                        </span>
                        <div style={{
                            backgroundColor: 'var(--bg-main)',
                            borderRadius: '20px',
                            padding: '4px 10px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            border: '1px solid var(--accent-light)'
                        }}>
                            <button onClick={(e) => { e.stopPropagation(); handleLike(); }} style={{ display: 'flex', alignItems: 'center' }}>
                                <Heart size={16} color="var(--heart-color)" fill={liked ? "var(--heart-color)" : "transparent"} />
                            </button>
                            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)' }}>{likesCount}</span>
                        </div>
                    </div>
                </div>

                <div style={{ flex: 1 }}></div>

                <button
                    className="btn-primary"
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    style={{ width: '100%', marginTop: '16px' }}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
