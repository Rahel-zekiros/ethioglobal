
import { Link } from "react-router-dom";
import "./Products.css";

function Products({ products = [] }) {
  return (
    <section className="shop-section" id="shop">
      <div className="shop-section-heading">
        <div>
          <p className="eyebrow">OUR COLLECTION</p>
          <h2>Discover Handmade Treasures</h2>
          <p className="shop-section-description">
            Explore unique handmade products created
            with love, passion, and tradition by Ethiopian artisans.
          </p>
        </div>

        <span className="product-count">
          {products.length} Products
        </span>
      </div>

      {products.length === 0 ? (
        <div className="empty-products">
          <h3>No Products Available</h3>
          <p>Our collection is being updated. Please check back soon.</p>
          <Link to="/" className="back-home-link">
            Back to Home
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => {
            const isOutOfStock =
              product.availability === "Out of Stock";

            return (
              <article className="product-card" key={product.id}>
                <Link
                  to={`/product/${product.id}`}
                  className="product-image-link"
                >
                  <div className="product-image-wrapper">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    {isOutOfStock && (
                      <span className="out-of-stock-badge">
                        Out of Stock
                      </span>
                    )}

                    <span className="product-image-overlay">
                      View Product
                    </span>
                  </div>
                </Link>

                <div className="product-info">
                  <p className="product-category">
                    {product.category}
                  </p>

                  <h3>{product.name}</h3>

                  <div className="product-card-bottom">
                    <strong>{product.price}</strong>

                    <Link
                      to={`/product/${product.id}`}
                      className="view-details-button"
                    >
                      View Details <span>→</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Products;
