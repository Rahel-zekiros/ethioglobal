
import { Link } from "react-router-dom";
import {
  FaGlobeAfrica,
  FaHeart,
  FaHandsHelping,
  FaGem,
} from "react-icons/fa";

import "./About.css";

function About() {
  return (
    <main className="ethio-about-page">

      {/* HERO SECTION */}
      <section className="ethio-about-hero">

        <p className="ethio-about-hero-label">
          OUR STORY · OUR PURPOSE
        </p>

        <h1 className="ethio-about-hero-title">
          Connecting Ethiopia
          <span> to the World.</span>
        </h1>

        <p className="ethio-about-hero-text">
          We bring authentic Ethiopian handmade products closer
          to the world by connecting talented local artisans
          with global buyers.
        </p>

        <Link
          to="/shop"
          className="ethio-about-hero-link"
        >
          Explore Our Collection
        </Link>

      </section>

      {/* OUR STORY */}
      <section className="ethio-about-story">

        <div className="ethio-about-story-heading">
          <span>WHO WE ARE</span>

          <h2>More Than a Marketplace.</h2>
        </div>

        <div className="ethio-about-story-description">

          <p>
            Ethiopia has a rich heritage of handmade craftsmanship.
            Every woven basket, ceramic creation, and handmade
            accessory represents creativity, tradition, and skill.
          </p>

          <p>
            ETHIOGLOBAL is designed to give these creations a
            wider audience. Our marketplace helps local artisans
            showcase their work and gives international buyers
            an opportunity to discover authentic Ethiopian products.
          </p>

        </div>

      </section>

      {/* MISSION AND VISION */}
      <section className="ethio-about-purpose">

        <article className="ethio-about-purpose-card">

          <div className="ethio-about-purpose-icon">
            <FaGlobeAfrica />
          </div>

          <span className="ethio-about-purpose-label">
            OUR VISION
          </span>

          <h2>
            Taking Ethiopian Craftsmanship Worldwide.
          </h2>

          <p>
            To create a trusted global destination where
            Ethiopian handmade products and cultural creativity
            can be discovered and appreciated.
          </p>

        </article>

        <article className="ethio-about-purpose-card">

          <div className="ethio-about-purpose-icon">
            <FaHeart />
          </div>

          <span className="ethio-about-purpose-label">
            OUR MISSION
          </span>

          <h2>
            Creating Opportunities Through Connection.
          </h2>

          <p>
            To connect local artisans with global buyers through
            digital commerce while celebrating Ethiopian
            craftsmanship and cultural heritage.
          </p>

        </article>

      </section>

      {/* CORE VALUES */}
      <section className="ethio-about-values">

        <div className="ethio-about-values-heading">

          <span>WHAT GUIDES US</span>

          <h2>Our Core Values.</h2>

          <p>
            The principles behind every connection we create.
          </p>

        </div>

        <div className="ethio-about-values-grid">

          <article className="ethio-about-value-card">
            <FaGem />

            <h3>Authenticity</h3>

            <p>
              Celebrating genuine handmade products and
              the stories behind them.
            </p>
          </article>

          <article className="ethio-about-value-card">
            <FaHandsHelping />

            <h3>Empowerment</h3>

            <p>
              Supporting artisans with opportunities to
              reach wider markets.
            </p>
          </article>

          <article className="ethio-about-value-card">
            <FaGlobeAfrica />

            <h3>Global Connection</h3>

            <p>
              Connecting Ethiopian creativity with
              customers around the world.
            </p>
          </article>

          <article className="ethio-about-value-card">
            <FaHeart />

            <h3>Cultural Heritage</h3>

            <p>
              Respecting and sharing Ethiopia's traditions
              and craftsmanship.
            </p>
          </article>

        </div>

      </section>

      {/* FINAL SECTION */}
      <section className="ethio-about-closing">

        <h2>Every Creation Has a Story.</h2>

        <p>
          Discover the beauty of Ethiopian handmade products
          and the creativity behind every piece.
        </p>

        <Link
          to="/shop"
          className="ethio-about-closing-link"
        >
          Discover Our Products →
        </Link>

      </section>

    </main>
  );
}

export default About;
