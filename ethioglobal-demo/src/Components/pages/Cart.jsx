
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";
function Cart() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  // Convert price string into a number
  const getPrice = (price) => {
    return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
  };

  // Check latest product availability
  const getLatestAvailability = (item) => {
    try {
      const savedProducts = localStorage.getItem("ethioGlobalProducts");

      if (!savedProducts) {
        return item.availability || "In Stock";
      }

      const products = JSON.parse(savedProducts);

      const latestProduct = products.find(
        (product) => String(product.id) === String(item.id)
      );

      return latestProduct
        ? latestProduct.availability || "In Stock"
        : "Out of Stock";
    } catch (error) {
      console.error("Could not check product availability:", error);
      return item.availability || "In Stock";
    }
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce((total, item) => {
    return total + getPrice(item.price) * item.quantity;
  }, 0);

  // Identify unavailable products
  const unavailableItems = cartItems.filter(
    (item) => getLatestAvailability(item) === "Out of Stock"
  );

  const hasUnavailableItems = unavailableItems.length > 0;

  return (
    <main className="cart-page">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>You haven't added any products yet.</p>

          <Link to="/shop" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {hasUnavailableItems && (
            <div className="cart-stock-warning" role="alert">
              <strong>Some products are currently unavailable.</strong>
              <p>
                Please remove the unavailable products before proceeding
                to checkout.
              </p>
            </div>
          )}

          <div className="cart-items">
            {cartItems.map((item) => {
              const price = getPrice(item.price);
              const isOutOfStock =
                getLatestAvailability(item) === "Out of Stock";

              return (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <p className="cart-category">
                      {item.category || "Ethiopian Artisan Collection"}
                    </p>

                    <h3>{item.name}</h3>

                    <p>${price.toFixed(2)}</p>

                    {isOutOfStock && (
                      <span className="cart-out-of-stock">
                        Out of Stock
                      </span>
                    )}

                    <div className="quantity-controls">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        disabled={isOutOfStock}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove item
                    </button>
                  </div>

                  <div className="cart-item-subtotal">
                    ${(price * item.quantity).toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="cart-summary">
            <p className="cart-summary-eyebrow">
              YOUR ORDER
            </p>

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>
                Items (
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)})
              </span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-row total-row">
              <strong>Subtotal</strong>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>

            {hasUnavailableItems ? (
              <button
                type="button"
                className="checkout-button checkout-disabled"
                disabled
              >
                Remove Unavailable Products
              </button>
            ) : (
              <Link to="/checkout" className="checkout-button">
                Proceed to Checkout →
              </Link>
            )}

            <Link to="/shop" className="continue-shopping">
              Continue Shopping
            </Link>

            <p className="cart-secure-note">
              Authentic Ethiopian craftsmanship, delivered worldwide.
            </p>
          </aside>
        </>
      )}
    </main>
  );
}

export default Cart;
