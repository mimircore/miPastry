import { Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import './ProductCard.css';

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
            await fetch('http://localhost:5130/api/user/wishlist', {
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
        <div className="fade-in product-card" onClick={() => {}}>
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
                        <p className="product-card-category">{product.category}</p>
                    </div>
                    <div className="product-card-price-group">
                        <span className="product-card-price">
                            ${product.price.toFixed(2)}
                        </span>
                        <div className="product-card-like-badge">
                            <button onClick={(e) => { e.stopPropagation(); handleLike(); }} className="product-card-like-btn">
                                <Heart size={16} color="var(--heart-color)" fill={liked ? "var(--heart-color)" : "transparent"} />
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
