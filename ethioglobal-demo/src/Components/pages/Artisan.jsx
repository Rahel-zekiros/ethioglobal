
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaHandsHelping,
} from "react-icons/fa";

import "./Artisan.css";

const artisans = [
  {
    id: 1,
    name: "Traditional Basket Weaver",
    location: "Addis Ababa, Ethiopia",
    craft: "Basket Weaving",
    image: "/images/artisan1.jpg",
    description:
      "Creating beautiful handmade baskets inspired by Ethiopian traditions and craftsmanship.",
  },
  {
    id: 2,
    name: "Ethiopian Ceramic Artist",
    location: "Gondar, Ethiopia",
    craft: "Traditional Pottery",
    image: "/images/artisan2.jpg",
    description:
      "Transforming natural clay into unique ceramic pieces through traditional techniques.",
  },
  {
  id: 3,
  name: "Traditional Pottery Artisan",
  location: "Gondar, Ethiopia",
  craft: "Traditional Pottery",
  image: "/images/artisan3.jpg",
  description:
    "Creating beautiful handmade pottery using traditional Ethiopian techniques and craftsmanship.",
},

];

function Artisans() {
  return (
    <main className="ethio-artisans-page">

      {/* HERO SECTION */}
      <section className="ethio-artisans-hero">
        <div className="ethio-artisans-hero-content">
          <p className="ethio-artisans-eyebrow">
            THE PEOPLE BEHIND THE CRAFT
          </p>

          <h1>
            Meet the Hands
            <span> Behind Every Creation.</span>
          </h1>

          <p className="ethio-artisans-hero-description">
            Every handmade treasure begins with a talented artisan.
            Discover the people, creativity, and traditions
            that bring Ethiopian craftsmanship to life.
          </p>

          <Link
            to="/shop"
            className="ethio-artisans-hero-button"
          >
            Explore Their Creations
            <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="ethio-artisans-intro">
        <div className="ethio-artisans-intro-icon">
          <FaHandsHelping />
        </div>

        <div>
          <p className="ethio-artisans-section-label">
            CRAFTED WITH PURPOSE
          </p>

          <h2>
            Behind Every Product, There Is a Story.
          </h2>

          <p>
            ETHIOGLOBAL celebrates the talented people behind
            Ethiopia's handmade products. We aim to connect
            their creativity with customers around the world.
          </p>
        </div>
      </section>

      {/* FEATURED ARTISANS */}
      <section className="ethio-artisans-featured">
        <div className="ethio-artisans-heading">
          <div>
            <p className="ethio-artisans-section-label">
              OUR CREATIVE COMMUNITY
            </p>

            <h2>Meet Our Artisans.</h2>

            <p>
              Discover the skills and craftsmanship
              behind our collection.
            </p>
          </div>
        </div>

        <div className="ethio-artisans-grid">
          {artisans.map((artisan) => (
            <article
              className="ethio-artisans-card"
              key={artisan.id}
            >
              <div className="ethio-artisans-image-wrapper">
                <img
                  src={artisan.image}
                  alt={artisan.craft}
                  loading="lazy"
                />
                <span className="ethio-artisans-craft-tag">
                  {artisan.craft}
                </span>
              </div>

              <div className="ethio-artisans-card-content">
                <h3>{artisan.name}</h3>

                <p className="ethio-artisans-location">
                  <FaMapMarkerAlt />
                  {artisan.location}
                </p>

                <p className="ethio-artisans-description">
                  {artisan.description}
                </p>

                <Link
                  to="/shop"
                  className="ethio-artisans-card-link"
                >
                  Explore Products
                  <FaArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="ethio-artisans-demo-note">
          Note: Artisan profiles shown here are illustrative demo examples.
        </p>
      </section>

      {/* CRAFT CATEGORIES */}
      <section className="ethio-artisans-crafts">
        <div className="ethio-artisans-crafts-heading">
          <p className="ethio-artisans-section-label">
            THE BEAUTY OF HANDMADE
          </p>

          <h2>Tradition in Every Detail.</h2>

          <p>
            Explore the different forms of craftsmanship
            represented in Ethiopian handmade products.
          </p>
        </div>

        <div className="ethio-artisans-craft-list">
          <div>Basket Weaving</div>
          <div>Traditional Pottery</div>
          <div>Handmade Jewelry</div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="ethio-artisans-closing">
        <p>ETHIOGLOBAL</p>

        <h2>
          Every Artisan Deserves
          <span> a Global Audience.</span>
        </h2>

        <Link to="/shop">
          Discover Handmade Products
          <FaArrowRight />
        </Link>
      </section>

    </main>
  );
}

export default Artisans;
