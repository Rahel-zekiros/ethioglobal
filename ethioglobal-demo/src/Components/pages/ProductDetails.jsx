
import { useState } from "react";
import { useParams } from "react-router-dom";
import productsData from "../data/products";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [cartMessage, setCartMessage] = useState("");
  const [isAdded, setIsAdded] = useState(false);

  const savedProducts = localStorage.getItem("ethioGlobalProducts");

  let products = productsData;

  try {
    products = savedProducts
      ? JSON.parse(savedProducts)
      : productsData;
  } catch (error) {
    console.error("Could not load saved products:", error);
  }

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <main className="product-details-page">
        <h2>Product not found!</h2>
      </main>
    );
  }

  const isOutOfStock =
    product.availability === "Out of Stock";

  const handleAddToCart = () => {
    setCartMessage("");
    setIsAdded(false);

    const added = addToCart(product);

    if (!added) {
      setCartMessage(
        "Sorry, this product is currently out of stock."
      );
      return;
    }

    setIsAdded(true);
    setCartMessage("Product successfully added to your cart!");
  };

  return (
    <main className="product-details-page">
      <div className="product-details-container">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <p className="eyebrow">{product.category}</p>

          <h1>{product.name}</h1>

          <h2>{product.price}</h2>

          <p className="product-description">
            {product.description ||
              "Discover this authentic handmade Ethiopian treasure, carefully created by talented local artisans with traditional craftsmanship."}
          </p>

          <div className="product-specifications">
            <h3>Product Information</h3>

            <div className="specification-row">
              <span>Material</span>
              <strong>
                {product.material || "Handcrafted Material"}
              </strong>
            </div>

            <div className="specification-row">
              <span>Origin</span>
              <strong>{product.origin || "Ethiopia"}</strong>
            </div>

            <div className="specification-row">
              <span>Size</span>
              <strong>{product.size || "Standard"}</strong>
            </div>

            <div className="specification-row">
              <span>Availability</span>
              <strong
                className={`product-availability ${
                  isOutOfStock ? "out-of-stock" : "in-stock"
                }`}
              >
                {product.availability || "In Stock"}
              </strong>
            </div>
          </div>

          <button
            className="add-to-cart-button"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            <span>🛒</span>
            {isOutOfStock
              ? "Currently Unavailable"
              : isAdded
              ? "Added to Cart ✓"
              : "Add to Cart"}
          </button>

          {cartMessage && (
            <p
              className={`cart-feedback ${
                isAdded ? "success" : "error"
              }`}
              role="status"
            >
              {cartMessage}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
