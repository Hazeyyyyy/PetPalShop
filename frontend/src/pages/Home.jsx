import { Link } from "react-router-dom";
import { ArrowRight, Heart, ShieldCheck, Truck } from "lucide-react";

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-text">
          <span className="hero-label">WELCOME TO PETPALSHOP</span>

          <h1>Everything Your Pet Needs!</h1>

          <p>
            Give your furry friends the love and care they deserve. Find their
            favorite food, toys, and everyday essentials.
          </p>

          <Link to="/products" className="primary-button">
            Shop Now <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=700"
            alt="Happy golden dog"
          />
        </div>
      </section>

      <section className="features-section">
        <div className="feature-card">
          <Truck size={26} />
          <div>
            <h3>Easy Shopping</h3>
            <p>Simple and convenient pet shopping.</p>
          </div>
        </div>

        <div className="feature-card">
          <ShieldCheck size={26} />
          <div>
            <h3>Quality Products</h3>
            <p>Everyday essentials for your pets.</p>
          </div>
        </div>

        <div className="feature-card">
          <Heart size={26} />
          <div>
            <h3>Made with Love</h3>
            <p>Your pet's happiness comes first.</p>
          </div>
        </div>
      </section>

      <section className="home-shop-section">
        <div>
          <span className="section-label">FOR YOUR FURRY FRIENDS</span>
          <h2>Find Something Special</h2>
          <p>Everything they need, all in one place.</p>
        </div>

        <Link to="/products" className="text-link">
          View Products <ArrowRight size={17} />
        </Link>
      </section>

      <section className="home-banner">
        <div>
          <h2>Happy Pets, Happy Life!</h2>
          <p>Make every day special for your furry friend.</p>
        </div>

        <Link to="/products" className="secondary-button">
          Explore Shop
        </Link>
      </section>
    </div>
  );
};

export default Home;