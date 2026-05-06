import ProductCard from '../ProductCard/ProductCard';
import type { Product } from '../../context/CartContext';
import './ProductList.css';

interface ProductListProps {
    products: Product[];
}

const ProductList = ({ products }: ProductListProps) => {
    if (products.length === 0) {
        return (
            <div className="product-list-empty">
                <p>No pastries found matching your criteria.</p>
            </div>
        );
    }

    return (
        <div className="product-list-grid">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ProductList;
