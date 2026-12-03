import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { reconcilePayment } from "../api/paymentApi";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();

  const [message, setMessage] = useState("Verifying your payment...");
  const [paid, setPaid] = useState(false);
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

        if (response.payment_status === "paid") {
          setPaid(true);
          setMessage("Your payment has been received successfully!");
        } else if (response.payment_status === "failed") {
          setMessage("Your payment was not successful.");
        } else {
          setMessage(
            "Your payment is still being confirmed. Please check again later.",
          );
        }
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to verify your payment.",
        );
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [searchParams]);

  return (
    <section className="checkout-page">
      <h1>{paid ? "Payment Successful!" : "Payment Status"}</h1>

      <p>{loading ? "Please wait..." : message}</p>

      {!loading && paid && (
        <Link to="/orders" className="primary-button">
          View My Orders
        </Link>
      )}

      {!loading && !paid && (
        <Link to="/products" className="primary-button">
          Back to Products
        </Link>
      )}
    </section>
  );
};

export default PaymentSuccess;