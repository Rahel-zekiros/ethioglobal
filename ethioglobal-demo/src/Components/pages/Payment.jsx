
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Payment.css";

function Payment() {
  const [paymentMethod, setPaymentMethod] = useState("");

  const navigate = useNavigate();
  const { cartItems } = useCart();

  // Get checkout information safely
  let checkoutData = null;

  try {
    checkoutData = JSON.parse(
      localStorage.getItem("ethioGlobalPendingCheckout") || "null"
    );
  } catch (error) {
    console.error("Could not load checkout information:", error);
  }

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

  // Find unavailable products in the current cart
  const unavailableItems = cartItems.filter(
    (item) => getLatestAvailability(item) === "Out of Stock"
  );

  // Protect payment page
  if (!checkoutData || cartItems.length === 0) {
    return (
      <main className="payment-page">
        <div className="payment-container">
          <h2>No pending checkout found.</h2>

          <button
            className="payment-continue-button"
            onClick={() => navigate("/shop")}
          >
            Continue Shopping
          </button>
        </div>
      </main>
    );
  }

  // Protect against unavailable products
  if (unavailableItems.length > 0) {
    return (
      <main className="payment-page">
        <div className="payment-container">
          <div className="payment-stock-warning">
            <h2>Some Products Are Unavailable</h2>

            <p>
              These products are currently out of stock:
            </p>

            <ul>
              {unavailableItems.map((item) => (
                <li key={item.id}>{item.name}</li>
              ))}
            </ul>

            <p>
              Please return to your cart and remove these products
              before continuing with payment.
            </p>

            <button
              className="payment-continue-button"
              onClick={() => navigate("/cart")}
            >
              Return to Cart
            </button>
          </div>
        </div>
      </main>
    );
  }

  const { customer, items, total } = checkoutData;

  // Handle payment method selection
  const handleContinue = () => {
    // Check availability again before continuing
    const currentUnavailableItems = cartItems.filter(
      (item) => getLatestAvailability(item) === "Out of Stock"
    );

    if (currentUnavailableItems.length > 0) {
      alert(
        "Some products are now out of stock. Please return to your cart."
      );
      navigate("/cart");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method.");
      return;
    }

    // Save selected payment method
    const updatedCheckout = {
      ...checkoutData,
      paymentMethod,
    };

    localStorage.setItem(
      "ethioGlobalPendingCheckout",
      JSON.stringify(updatedCheckout)
    );

    // Navigate to payment details page
    navigate("/payment-details");
  };

  return (
    <main className="payment-page">
      <div className="payment-container">

        {/* Payment Header */}
        <div className="payment-header">
          <p className="eyebrow">SECURE CHECKOUT</p>

          <h1>Payment</h1>

          <p>
            Choose your preferred payment method
            to continue with your order.
          </p>
        </div>

        <div className="payment-layout">

          {/* Payment Methods */}
          <section className="payment-method-section">
            <h2>Payment Method</h2>

            {/* International Card */}
            <label
              className={`payment-option ${
                paymentMethod === "international-card"
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="international-card"
                checked={paymentMethod === "international-card"}
                onChange={(event) =>
                  setPaymentMethod(event.target.value)
                }
              />

              <div>
                <h3>International Card</h3>
                <p>Visa / Mastercard</p>
                <small>Demo card payment</small>
              </div>
            </label>

            {/* Local Digital Payment */}
            <label
              className={`payment-option ${
                paymentMethod === "local-payment"
                  ? "selected"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="local-payment"
                checked={paymentMethod === "local-payment"}
                onChange={(event) =>
                  setPaymentMethod(event.target.value)
                }
              />

              <div>
                <h3>Local Digital Payment</h3>
                <p>Bank Transfer / Mobile Wallet</p>
                <small>Demo local payment</small>
              </div>
            </label>

            {/* Demo Notice */}
            <div className="payment-notice">
              <strong>Demo Payment</strong>

              <p>
                This is a demonstration checkout.
                No real payment will be processed.
              </p>
            </div>

            {/* Continue Button */}
            <button
              type="button"
              className="payment-continue-button"
              onClick={handleContinue}
            >
              Continue to Payment Details
            </button>

          </section>

          {/* Order Summary */}
          <aside className="payment-summary">
            <h2>Order Summary</h2>

            {items.map((item) => (
              <div className="payment-product" key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>

                <strong>
                  $
                  {(
                    Number(
                      String(item.price).replace(/[^0-9.]/g, "")
                    ) * item.quantity
                  ).toFixed(2)}
                </strong>
              </div>
            ))}

            {/* Total */}
            <div className="payment-total">
              <span>Total</span>

              <strong>
                ${Number(total).toFixed(2)}
              </strong>
            </div>

            {/* Delivery Information */}
            <div className="payment-customer">
              <h3>Delivery Information</h3>

              <p>{customer.fullName}</p>
              <p>{customer.email}</p>
              <p>{customer.phone}</p>
              <p>{customer.address}</p>
              <p>
                {customer.city}, {customer.country}
              </p>
            </div>

          </aside>

        </div>
      </div>
    </main>
  );
}

export default Payment;
