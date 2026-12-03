import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";
import { getOrderDetails } from "../api/orderApi";
import { getPayment } from "../api/paymentApi";

const OrderDetails = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState("unknown");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const response = await getOrderDetails(id);

        setOrder({
          ...(response.order || response),
          items: response.items || [],
        });

        try {
          const paymentResponse = await getPayment(id);

          setPaymentStatus(
            paymentResponse.payment?.payment_status || "unknown",
          );
        } catch (err) {
          setPaymentStatus("unavailable");
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load order details.",
        );
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrderDetails();
    } else {
      setLoading(false);
    }
  }, [id, user]);

  if (!user) {
    return (
      <section className="checkout-page">
        <h1>Order Details</h1>
        <p>Please log in to continue.</p>
        <Link to="/login">Log in here</Link>
      </section>
    );
  }

  if (loading) {
    return <p>Loading order details...</p>;
  }

  if (error) {
    return (
      <section className="checkout-page">
        <h1>Order Details</h1>
        <p>{error}</p>
        <Link to="/orders">Back to My Orders</Link>
      </section>
    );
  }

  const items = order?.items || order?.order_items || [];

  return (
    <section className="checkout-page">
      <h1>Order Details</h1>

      <h2>Order #{order?.order_id || id}</h2>

      <p>Order Status: {order?.order_status}</p>

      <p>Payment Status: {paymentStatus}</p>

      <h2>Items</h2>

      {items.length === 0 ? (
        <p>No order items found.</p>
      ) : (
        items.map((item, index) => (
          <div key={item.order_item_id || index}>
            <h3>{item.product_name}</h3>

            <p>Quantity: {item.quantity}</p>

            <p>Price: ₱{Number(item.price).toFixed(2)}</p>
          </div>
        ))
      )}

      <h2>Total: ₱{Number(order?.total_amount || 0).toFixed(2)}</h2>

      <Link to="/orders">Back to My Orders</Link>
    </section>
  );
};

export default OrderDetails;