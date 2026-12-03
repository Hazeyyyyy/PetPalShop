import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, ArrowLeft } from "lucide-react";

import { getProducts } from "../api/productApi";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { getErrorMessage } from "../utils/errorHandler";

const ProductDetails = () => {
  const { id } = useParams();

  const { user } = useContext(AuthContext);
  const { addProductToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getProducts(controller.signal);

        const selectedProduct = (response.products || []).find(
          (item) => String(item.product_id) === id,
        );

        if (!selectedProduct) {
          setError("Product not found.");
          return;
        }

        setProduct(selectedProduct);
      } catch (err) {
        if (err.name !== "CanceledError") {
          setError(getErrorMessage(err));
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => controller.abort();
  }, [id]);

  // Add selected product to cart
  const handleAddToCart = async () => {
    if (!user) {
      setMessage("Please log in to add products to your cart.");
      return;
    }

    try {
      setMessage("");

      await addProductToCart(user.user_id, product.product_id, 1);

      setMessage("Product added to your cart!");
    } catch (err) {
      setMessage(getErrorMessage(err));
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <section className="page-section">
        <ErrorMessage message={error} />

        <Link to="/products" className="primary-button">
          <ArrowLeft size={18} />
          Back to Products
        </Link>
      </section>
    );
  }

  return (
    <div className="product-details-page">
      <Link to="/products" className="back-link">
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <section className="product-details-card">
        <div className="product-details-image">
          <img
            src={
              product.image_url ||
              "https://placehold.co/500x400?text=Pet+Product"
            }
            alt={product.product_name}
          />
        </div>

        <div className="product-details-info">
          <span className="section-label">PETPALSHOP COLLECTION</span>

          <h1>{product.product_name}</h1>

          <p className="details-price">₱{Number(product.price).toFixed(2)}</p>

          <p className="details-description">
            {product.description ||
              "A great choice for your furry friend's everyday needs."}
          </p>

          <p className="details-stock">
            {product.stock > 0
              ? `${product.stock} items available`
              : "Out of Stock"}
          </p>

          {message && (
            <p className="cart-notice" role="status">
              {message}
              {!user && (
                <>
                  {" "}
                  <Link to="/login">Log in here</Link>.
                </>
              )}
            </p>
          )}

          <button
            className="details-cart-button"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            <ShoppingCart size={19} />
            {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;