
import React from "react";
import "./aboutus.css";

function AboutUs() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About Zepto</h1>
        <p>Making grocery shopping faster and easier.</p>
      </section>

      <section className="about-content">
        <h2>Who We Are</h2>

        <p>
          Zepto is a grocery shopping platform designed to make
          everyday shopping convenient. Customers can explore
          fresh vegetables, quality non-vegetarian products
          and daily essentials in one place.
        </p>

        <h2>Our Mission</h2>

        <p>
          Our mission is to provide a simple, convenient
          and enjoyable grocery shopping experience.
        </p>

        <h2>Why Choose Us?</h2>

        <div className="about-features">
          <div>⚡ Fast Delivery</div>
          <div>🥬 Fresh Products</div>
          <div>💰 Best Prices</div>
        </div>
      </section>

    </div>
  );
}

export default AboutUs;
