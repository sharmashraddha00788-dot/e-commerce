import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/cartContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <h2 className="brand">Student Gadgets</h2>
      <div className="nav-links">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/products" className="nav-link">
          Products
        </Link>
        <Link to="/cart" className="nav-link cart-pill">
          Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;