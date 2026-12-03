import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { reconcilePayment } from "../api/paymentApi";

const PaymentCancelled = () => {
  const [searchParams] = useSearchParams();

  const [message, setMessage] = useState("Checking your payment status...");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyPayment = async () => {
      const orderId = searchParams.get("order_id");

      if (!orderId) {
        setMessage("Order ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const response = await reconcilePayment(orderId);

        if (response.payment_status === "failed") {
          setMessage("Your payment was unsuccessful.");
        } else if (response.payment_status === "paid") {
          setMessage("Your payment was actually successful!");
        } else {
          setMessage(
            "Your payment is still being confirmed. Please check My Orders later.",
          );
        }
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "Unable to verify your payment status.",
        );
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [searchParams]);

  return (
    <section className="checkout-page">
      <h1>Payment Status</h1>

      <p>{loading ? "Please wait..." : message}</p>

      {!loading && (
        <>
          <Link to="/orders" className="primary-button">
            View My Orders
          </Link>

          <p>
            <Link to="/products">Continue Shopping</Link>
          </p>
        </>
      )}
    </section>
  );
};

export default PaymentCancelled;