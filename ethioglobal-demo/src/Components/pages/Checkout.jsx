
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  // Convert price into a number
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

  // Calculate order subtotal
  const subtotal = cartItems.reduce((total, item) => {
    return total + getPrice(item.price) * item.quantity;
  }, 0);

  // Find unavailable products
  const unavailableItems = cartItems.filter(
    (item) => getLatestAvailability(item) === "Out of Stock"
  );

  const hasUnavailableItems = unavailableItems.length > 0;

  // Handle checkout form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    // Verify product availability again
    const unavailableProducts = cartItems.filter(
      (item) => getLatestAvailability(item) === "Out of Stock"
    );

    if (unavailableProducts.length > 0) {
      alert(
        "Some products are currently out of stock. Please return to your cart and remove them."
      );
      return;
    }

    // Get customer information
    const formData = new FormData(event.target);

    const customer = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      country: formData.get("country"),
      city: formData.get("city"),
      phone: formData.get("phone"),
      address: formData.get("address"),
    };

    // Create temporary checkout information
    const checkoutData = {
      customer,
      items: cartItems,
      total: subtotal,
    };

    // Save checkout information temporarily
    localStorage.setItem(
      "ethioGlobalPendingCheckout",
      JSON.stringify(checkoutData)
    );

    // Navigate to Payment Page
    navigate("/payment");
  };

  // Check if cart is empty
  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-container">
          <div className="checkout-form-section">
            <h2>Your cart is empty.</h2>

            <button
              className="place-order-button"
              onClick={() => navigate("/shop")}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">

        {/* Customer Information Form */}
        <div className="checkout-form-section">
          <p className="eyebrow">
            COMPLETE YOUR ORDER
          </p>

          <h1>Checkout</h1>

          <p>
            Please enter your delivery information.
          </p>

          {hasUnavailableItems ? (
            <div className="checkout-stock-warning" role="alert">
              <h3>Some Products Are Unavailable</h3>

              <p>
                The following products are currently out of stock:
              </p>

              <ul>
                {unavailableItems.map((item) => (
                  <li key={item.id}>{item.name}</li>
                ))}
              </ul>

              <p>
                Please remove these products from your cart before
                continuing.
              </p>

              <button
                type="button"
                className="place-order-button"
                onClick={() => navigate("/cart")}
              >
                Return to Cart
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label>Full Name</label>
              <input
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                required
              />

              <label>Email Address</label>
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />

              <label>Country</label>
              <input
                name="country"
                type="text"
                placeholder="Enter your country"
                required
              />

              <label>City</label>
              <input
                name="city"
                type="text"
                placeholder="Enter your city"
                required
              />

              <label>Phone Number</label>
              <input
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                required
              />

              <label>Delivery Address</label>
              <textarea
                name="address"
                placeholder="Enter your complete delivery address"
                rows="4"
                required
              />

              <button
                type="submit"
                className="place-order-button"
              >
                Continue to Payment
              </button>
            </form>
          )}
        </div>

        {/* Order Summary */}
        <div className="checkout-summary">
          <h2>Your Order</h2>

          {cartItems.map((item) => {
            const isOutOfStock =
              getLatestAvailability(item) === "Out of Stock";

            return (
              <div className="checkout-product" key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                  {isOutOfStock && (
                    <small className="checkout-unavailable-label">
                      Out of Stock
                    </small>
                  )}
                </span>

                <strong>
                  ${(getPrice(item.price) * item.quantity).toFixed(2)}
                </strong>
              </div>
            );
          })}

          <div className="checkout-total">
            <strong>Subtotal</strong>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Checkout;
