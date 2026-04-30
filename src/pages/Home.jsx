import { Link } from "react-router-dom";

function Home(){
  return (
    <section className="hero">
      <p className="badge">Capstone React Store</p>
      <h1>Welcome to Student Gadgets</h1>
      <p className="hero-text">
        Explore affordable gadgets for students, add items to your cart, and
        review your order instantly.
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