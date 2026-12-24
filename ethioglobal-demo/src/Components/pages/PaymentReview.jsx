
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./PaymentReview.css";

// Check the latest product availability
function getUnavailableItems(items = []) {
  try {
    const savedProducts = localStorage.getItem("ethioGlobalProducts");

    if (!savedProducts) {
      return items.filter(
        (item) => item.availability === "Out of Stock"
      );
    }

    const products = JSON.parse(savedProducts);

    if (!Array.isArray(products)) {
      return items;
    }

    return items.filter((item) => {
      const latestProduct = products.find(
        (product) => String(product.id) === String(item.id)
      );

      return (
        !latestProduct ||
        latestProduct.availability === "Out of Stock"
      );
    });
  } catch (error) {
    console.error("Could not check stock:", error);
    return items;
  }
}

function PaymentReview() {
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Safely get pending checkout information
  let checkoutData = null;

  try {
    checkoutData = JSON.parse(
      localStorage.getItem("ethioGlobalPendingCheckout") || "null"
    );
  } catch (error) {
    console.error("Invalid checkout data:", error);
  }

  // Protect this page
  const hasValidCheckout =
    checkoutData &&
    Array.isArray(checkoutData.items) &&
    checkoutData.items.length > 0;

  if (!hasValidCheckout) {
    return (
      <main className="payment-review-page">
        <div className="payment-review-container">
          <h2>No pending order found.</h2>

          <button onClick={() => navigate("/shop")}>
            Continue Shopping
          </button>
        </div>
      </main>
    );
  }

  const {
    customer,
    items,
    total,
    paymentMethod,
    paymentDetails,
  } = checkoutData;

  // Check stock before displaying review
  const unavailableItems = getUnavailableItems(items);
  const hasUnavailableItems = unavailableItems.length > 0;

  // Check payment information
  if (!paymentDetails) {
    return (
      <main className="payment-review-page">
        <div className="payment-review-container">
          <h2>Payment details are missing.</h2>

          <button onClick={() => navigate("/payment")}>
            Back to Payment
          </button>
        </div>
      </main>
    );
  }

  // Display payment method
  const methodName =
    paymentMethod === "international-card"
      ? "International Card (Visa / Mastercard)"
      : "Local Digital Payment";

  // Create demo order
  const handleConfirmOrder = () => {
    if (isSubmitting) return;

    // Final stock verification
    const latestUnavailableItems = getUnavailableItems(items);

    if (latestUnavailableItems.length > 0) {
      alert(
        "Some products are now out of stock. Please return to your cart."
      );

      navigate("/cart");
      return;
    }

    setIsSubmitting(true);

    try {
      const orderId =
        "ETH-" + Date.now().toString().slice(-8);

      // Create new demo order
      const newOrder = {
        orderId,
        customer,
        items,
        total,
        paymentMethod,
        paymentDetails,
        paymentStatus: "Demo only - No real payment processed",
        orderStatus: "Pending",
        orderDate: new Date().toLocaleString(),
      };

      // Get previous orders
      const previousOrders = JSON.parse(
        localStorage.getItem("ethioGlobalOrders") || "[]"
      );

      if (!Array.isArray(previousOrders)) {
        throw new Error("Invalid order history.");
      }

      // Save new order
      localStorage.setItem(
        "ethioGlobalOrders",
        JSON.stringify([...previousOrders, newOrder])
      );

      // Remove pending checkout
      localStorage.removeItem("ethioGlobalPendingCheckout");

      // Clear cart
      clearCart();

      // Navigate to order confirmation
      navigate("/order-confirmation", {
        state: {
          customer,
          total,
          orderId,
          paymentMethod: methodName,
          paymentDetails,
          paymentStatus:
            "Demo only - No real payment processed",
        },
      });
    } catch (error) {
      console.error("Order creation failed:", error);

      alert(
        "We could not create your demo order. Please try again."
      );

      setIsSubmitting(false);
    }
  };

  return (
    <main className="payment-review-page">
      <div className="payment-review-container">

        {/* Page Header */}
        <div className="payment-review-header">
          <p className="eyebrow">FINAL REVIEW</p>

          <h1>Review Your Order</h1>

          <p>
            Please review your order and payment
            information before confirming.
          </p>
        </div>

        {/* Stock Warning */}
        {hasUnavailableItems && (
          <div className="review-stock-warning">
            <h2>Some Products Are No Longer Available</h2>

            <p>
              The following products are out of stock
              or no longer available:
            </p>

            <ul>
              {unavailableItems.map((item) => (
                <li key={item.id}>
                  {item.name} - Out of Stock
                </li>
              ))}
            </ul>

            <p>
              Please return to your cart and remove
              these products before continuing.
            </p>

            <button onClick={() => navigate("/cart")}>
              Return to Cart
            </button>
          </div>
        )}

        <div className="payment-review-layout">

          {/* Order Items */}
          <section className="review-card">
            <h2>Order Items</h2>

            {items.map((item) => (
              <div
                className="review-product"
                key={item.id}
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <strong>
                  $
                  {(
                    Number(
                      String(item.price).replace("$", "")
                    ) * item.quantity
                  ).toFixed(2)}
                </strong>
              </div>
            ))}

            <div className="review-total">
              <strong>Total</strong>

              <strong>
                ${Number(total).toFixed(2)}
              </strong>
            </div>
          </section>

          {/* Payment Information */}
          <section className="review-card">
            <h2>Payment Information</h2>

            <div className="review-info">
              <span>Payment Method</span>
              <strong>{methodName}</strong>
            </div>

            <div className="review-info">
              <span>Payment Type</span>
              <strong>
                {paymentDetails.paymentType}
              </strong>
            </div>

            <div className="review-info">
              <span>Demo Reference</span>
              <strong>
                {paymentDetails.demoReference}
              </strong>
            </div>

            <div className="review-info">
              <span>Payment Status</span>
              <strong>
                {paymentDetails.paymentStatus}
              </strong>
            </div>

            <div className="review-demo-notice">
              <strong>Demo Payment</strong>

              <p>
                This is a simulated payment process.
                No real money has been charged or transferred.
              </p>
            </div>
          </section>

          {/* Delivery Information */}
          <section className="review-card">
            <h2>Delivery Information</h2>

            <div className="review-customer-info">
              <p>
                <strong>{customer?.fullName}</strong>
              </p>

              <p>{customer?.email}</p>
              <p>{customer?.phone}</p>
              <p>{customer?.address}</p>

              <p>
                {customer?.city}, {customer?.country}
              </p>
            </div>
          </section>

        </div>

        {/* Action Buttons */}
        <div className="review-actions">

          <button
            className="review-back-button"
            onClick={() => navigate("/payment")}
            disabled={isSubmitting}
          >
            Back to Payment
          </button>

          <button
            className="review-confirm-button"
            onClick={handleConfirmOrder}
            disabled={hasUnavailableItems || isSubmitting}
          >
            {isSubmitting
              ? "Creating Order..."
              : "Confirm Demo Order"}
          </button>

        </div>

      </div>
    </main>
  );
}

export default PaymentReview;
