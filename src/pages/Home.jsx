import { Link } from "react-router-dom";

function Home(){
  return (
    <section className="hero">
      <p className="badge">React E-Commerce Store</p>
      <h1>Welcome to Shopify</h1>
      <p className="hero-text">
        Explore trending products, add items to your cart, and review your
        order instantly.
      </p>
      <div className="hero-cta">
        <Link className="btn btn-primary" to="/products">
          Start Shopping
        </Link>
      </div>
    </section>
  );
}
export default Home;