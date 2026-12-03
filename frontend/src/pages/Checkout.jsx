import { useContext, useState } from "react";
import { Link } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

import { placeOrder } from "../api/orderApi";
import { createCheckout } from "../api/paymentApi";
import { getErrorMessage } from "../utils/errorHandler";

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = cart.reduce((sum, item) => {
    return sum + Number(item.price) * Number(item.quantity);
  }, 0);

  const handleCheckout = async () => {
    try {
      setLoading(true);
      setError("");

      // Create the order
      const orderResponse = await placeOrder(user.user_id, couponCode);

      const orderId = orderResponse.order_id;

      // Create Maya checkout session
      const paymentResponse = await createCheckout(orderId);

      // Redirect to Maya payment page
      if (paymentResponse.checkout_url) {
        window.location.href = paymentResponse.checkout_url;
      } else {
        throw new Error("Maya checkout URL was not returned.");
      }
    } catch (err) {
      setError(
        getErrorMessage(err) + " Please check My Orders before trying again.",
      );
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <section className="checkout-page">
        <h1>Checkout</h1>
        <p>Please log in to continue.</p>
        <Link to="/login">Log in here</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="checkout-page">
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <Link to="/products">Continue Shopping</Link>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      <h2>Order Summary</h2>

      {cart.map((item) => (
        <div key={item.cart_item_id}>
          <p>{item.product_name}</p>
          <p>
            {item.quantity} x ₱{Number(item.price).toFixed(2)}
          </p>
        </div>
      ))}

      <h2>Total: ₱{total.toFixed(2)}</h2>

      <label>Coupon Code</label>

      <input
        type="text"
        placeholder="Enter coupon code (optional)"
        value={couponCode}
        onChange={(e) => setCouponCode(e.target.value)}
      />

      {error && <p className="auth-error">{error}</p>}

      <button onClick={handleCheckout} disabled={loading}>
        {loading ? "Processing..." : "Place Order"}
      </button>
    </section>
  );
};

export default Checkout;