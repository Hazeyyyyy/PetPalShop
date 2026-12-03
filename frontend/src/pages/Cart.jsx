import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

const Cart = () => {
  const { user } = useContext(AuthContext);

  const { cart, loading, fetchCart, changeQuantity, deleteCartItem } =
    useContext(CartContext);

  useEffect(() => {
    if (user) {
      fetchCart(user.user_id);
    }
  }, [user]);

  if (!user) {
    return (
      <section className="cart-page">
        <h1>Your Shopping Cart</h1>
        <p>Please log in to view your cart.</p>
        <Link to="/login">Log in here</Link>
      </section>
    );
  }

  if (loading) {
    return <p>Loading your cart...</p>;
  }

  const getTotal = () => {
    return cart.reduce((total, item) => {
      return total + Number(item.price) * Number(item.quantity);
    }, 0);
  };

  return (
    <section className="cart-page">
      <h1>Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      ) : (
        <div>
          {cart.map((item) => (
            <div className="cart-item" key={item.cart_item_id}>
              <h3>{item.product_name}</h3>

              <p>Price: ₱{Number(item.price).toFixed(2)}</p>

              <p>Quantity: {item.quantity}</p>

              <button
                onClick={() =>
                  changeQuantity(
                    user.user_id,
                    item.cart_item_id,
                    Number(item.quantity) - 1,
                  )
                }
                disabled={Number(item.quantity) <= 1}
              >
                -
              </button>

              <button
                onClick={() =>
                  changeQuantity(
                    user.user_id,
                    item.cart_item_id,
                    Number(item.quantity) + 1,
                  )
                }
              >
                +
              </button>

              <button
                onClick={() => deleteCartItem(user.user_id, item.cart_item_id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h2>Total: ₱{getTotal().toFixed(2)}</h2>

          <div className="cart-actions">
            <Link to="/products">Continue Shopping</Link>

            <Link to="/checkout" className="primary-button">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;