import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";
import { getOrders } from "../api/orderApi";
import { getPayment, createCheckout } from "../api/paymentApi";

const Orders = () => {
  const { user } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryingOrderId, setRetryingOrderId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const response = await getOrders(user.user_id);

        const ordersWithPayments = await Promise.all(
          (response.orders || []).map(async (order) => {
            try {
              const paymentResponse = await getPayment(order.order_id);

              return {
                ...order,
                payment_status:
                  paymentResponse.payment?.payment_status || "unknown",
              };
            } catch (err) {
              return {
                ...order,
                payment_status: "unavailable",
              };
            }
          }),
        );

        setOrders(ordersWithPayments);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const handleRetry = async (orderId) => {
    try {
      setRetryingOrderId(orderId);
      setError("");

      const response = await createCheckout(orderId);

      if (response.checkout_url) {
        window.location.href = response.checkout_url;
      } else {
        setError("Maya checkout URL was not returned.");
        setRetryingOrderId(null);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to retry payment.");

      setRetryingOrderId(null);
    }
  };

  if (!user) {
    return (
      <section className="checkout-page">
        <h1>My Orders</h1>
        <p>Please log in to view your orders.</p>
        <Link to="/login">Log in here</Link>
      </section>
    );
  }

  if (loading) {
    return <p>Loading your orders...</p>;
  }

  if (error && orders.length === 0) {
    return (
      <section className="checkout-page">
        <h1>My Orders</h1>
        <p>{error}</p>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h1>My Orders</h1>

      {error && <p className="auth-error">{error}</p>}

      {orders.length === 0 ? (
        <div>
          <p>You haven't placed any orders yet.</p>

          <Link to="/products" className="primary-button">
            Start Shopping
          </Link>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.order_id}>
            <h3>Order #{order.order_id}</h3>

            <p>Total: ₱{Number(order.total_amount).toFixed(2)}</p>

            <p>Order Status: {order.order_status}</p>

            <p>Payment Status: {order.payment_status}</p>

            <Link to={`/orders/${order.order_id}`}>View Details</Link>

            {order.payment_status === "failed" && (
              <button
                onClick={() => handleRetry(order.order_id)}
                disabled={retryingOrderId !== null}
              >
                {retryingOrderId === order.order_id
                  ? "Processing..."
                  : "Retry Payment"}
              </button>
            )}
          </div>
        ))
      )}

      <Link to="/products">Continue Shopping</Link>
    </section>
  );
};

export default Orders;