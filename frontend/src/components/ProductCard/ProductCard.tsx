import { Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import { isInWishlist, toggleWishlist } from '../../utils/wishlist';
import { api } from '../../api/client';
import './ProductCard.css';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [liked, setLiked] = useState(() =>
        user ? isInWishlist(user.email, product.id) : false
    );
    const [likesCount, setLikesCount] = useState(product.likes);

    useEffect(() => {
        setLikesCount(product.likes);
    }, [product.likes]);

    const handleLike = async () => {
        if (!user) {
            alert('Please log in to like this pastry!');
            return;
        }
        const isNowLiked = toggleWishlist(user.email, product.id);
        setLiked(isNowLiked);
        setLikesCount(prev => isNowLiked ? prev + 1 : Math.max(0, prev - 1));
        
        try {
            await api.toggleLikeProduct(product.id, isNowLiked);
            // We just let the backend update it silently, or we could update local product state here
            // but since we only display it, reloading the page will show the updated number.
        } catch (err) {
            console.error('Failed to toggle like on backend', err);
        }
    };

    return (
        <div className="fade-in product-card">
            <div className="product-card-img-wrapper">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-card-img"
                    onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1551106652-a5bcf4b29ce6?auto=format&fit=crop&q=80&w=600'; }}
                />
            </div>

            <div className="product-card-content">
                <div className="product-card-header">
                    <div className="product-card-title-group">
                        <h3 className="product-card-title">{product.name}</h3>
                        <p className="product-card-category">{product.category?.name ?? ''}</p>
                    </div>
                    <div className="product-card-price-group">
                        <span className="product-card-price">
                            ${product.price.toFixed(2)}
                        </span>
                        <div className="product-card-like-badge">
                            <button onClick={(e) => { e.stopPropagation(); handleLike(); }} className="product-card-like-btn">
                                <Heart size={16} color="var(--heart-color)" fill={liked ? 'var(--heart-color)' : 'transparent'} />
                            </button>
                            <span className="product-card-like-count">{likesCount}</span>
                        </div>
                    </div>
                </div>

                <div style={{ flex: 1 }}></div>

                <button
                    className="btn-primary product-card-add-btn"
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
