
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      <nav className="navbar">

        <Link to="/home" className="logo">
          🛒 FreshMart
        </Link>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/cart">🛒 Cart</Link>
        </div>

      </nav>

      <section className="hero">
        <h1>Groceries Delivered in Minutes!</h1>
        <p>Fresh vegetables, meat and daily essentials.</p>
        <Link to="/veg">
          <button>Shop Now</button>
        </Link>
      </section>

    </div>
  );
}

export default Home;
