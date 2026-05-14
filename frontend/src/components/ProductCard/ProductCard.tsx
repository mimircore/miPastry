import { Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import { isInWishlist, toggleWishlist } from '../../utils/wishlist';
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

    const handleLike = () => {
        if (!user) {
            alert('Please log in to like this pastry!');
            return;
        }
        setLiked(toggleWishlist(user.email, product.id));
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
                            <span className="product-card-like-count">{product.likes}</span>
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
