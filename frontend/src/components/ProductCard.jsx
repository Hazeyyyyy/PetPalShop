import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="product-card">
            <img
                src={product.image_url || 'https://placehold.co/300x200?text=Pet+Product'}
                alt={product.product_name}
            />

            <div className="product-card-content">
                <h3>{product.product_name}</h3>

                <p className="product-price">
                    ₱{Number(product.price).toFixed(2)}
                </p>

                <p className="product-stock">
                    Stock: {product.stock}
                </p>

                <Link
                    to={`/products/${product.product_id}`}
                    className="primary-button"
                >
                    View Details
                </Link>

                <button
                    onClick={() => onAddToCart(product)}
                    disabled={product.stock <= 0}
                >
                    <ShoppingCart size={18} />
                    {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;