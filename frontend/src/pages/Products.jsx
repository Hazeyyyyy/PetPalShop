import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

import { getProducts, getCategories } from "../api/productApi";
import ProductList from "../components/ProductList";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { getErrorMessage } from "../utils/errorHandler";

const Products = () => {
  const { user } = useContext(AuthContext);
  const { addProductToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] = await Promise.all([
          getProducts(controller.signal),
          getCategories(controller.signal),
        ]);

        setProducts(productResponse.products || []);
        setCategories(categoryResponse.categories || []);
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

    fetchData();

    return () => {
      controller.abort();
    };
  }, []);

  const handleAddToCart = async (product) => {
    if (!user) {
      setMessage("Please log in to add products to your cart.");
      return;
    }

    try {
      setMessage("");

      await addProductToCart(user.user_id, product.product_id, 1);

      setMessage(`${product.product_name} added to your cart!`);
    } catch (err) {
      setMessage(getErrorMessage(err));
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.product_name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      String(product.category_id) === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">
      <section className="products-heading">
        <span className="section-label">OUR COLLECTION</span>

        <h1>Pet Products</h1>

        <p>Find food, toys, and everyday essentials for your furry friends.</p>
      </section>

      <section className="products-controls">
        <div className="product-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search pet products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option
              key={category.category_id}
              value={String(category.category_id)}
            >
              {category.category_name}
            </option>
          ))}
        </select>
      </section>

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

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <Loading />
      ) : !error ? (
        <>
          <div className="products-result">
            <h2>Available Products</h2>
            <span>{filteredProducts.length} products found</span>
          </div>

          <ProductList
            products={filteredProducts}
            onAddToCart={handleAddToCart}
          />
        </>
      ) : null}
    </div>
  );
};

export default Products;