import { useContext } from "react";
import { CartContext } from "../context/cartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <section className="empty-state">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
      </section>
    );
  }

  return (
    <section>
      <h1>Your Cart</h1>
      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div>
              <h3 className="cart-item-title">{item.title}</h3>
              <p className="cart-item-meta">
                ${item.price.toFixed(2)} x {item.quantity}
              </p>
            </div>
            <button
              className="btn btn-danger"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <h3>Total: ${total.toFixed(2)}</h3>
        <button className="btn btn-secondary" onClick={clearCart}>
          Clear Cart
        </button>
      </div>
    </section>
  );
}

export default Cart;