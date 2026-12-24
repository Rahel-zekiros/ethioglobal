
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PaymentDetails.css";

// Check the latest product availability from Admin data
function getUnavailableItems(items = []) {
  try {
    const savedProducts = localStorage.getItem("ethioGlobalProducts");

    // Use the original product availability if Admin has not saved products yet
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

      // Product deleted or marked Out of Stock
      return (
        !latestProduct ||
        latestProduct.availability === "Out of Stock"
      );
    });
  } catch (error) {
    console.error("Could not check product availability:", error);
    return items;
  }
}

function PaymentDetails() {
  const navigate = useNavigate();

  const [localMethod, setLocalMethod] = useState("bank-transfer");

  // Safely get pending checkout information
  let checkoutData = null;

  try {
    checkoutData = JSON.parse(
      localStorage.getItem("ethioGlobalPendingCheckout") || "null"
    );
  } catch (error) {
    console.error("Invalid checkout data:", error);
  }

  const hasValidCheckout =
    checkoutData &&
    Array.isArray(checkoutData.items) &&
    checkoutData.items.length > 0;

  // Check latest stock availability
  const unavailableItems = hasValidCheckout
    ? getUnavailableItems(checkoutData.items)
    : [];

  const hasUnavailableItems = unavailableItems.length > 0;

  if (!hasValidCheckout) {
    return (
      <main className="payment-details-page">
        <h2>No pending checkout found.</h2>
        <button onClick={() => navigate("/shop")}>
          Continue Shopping
        </button>
      </main>
    );
  }

  // Prevent payment if a product is unavailable
  if (hasUnavailableItems) {
    return (
      <main className="payment-details-page">
        <div className="payment-details-container">
          <div className="payment-stock-warning">
            <h2>Some Products Are No Longer Available</h2>

            <p>
              Sorry! The following products are currently out of stock
              or no longer available.
            </p>

            <ul>
              {unavailableItems.map((item) => (
                <li key={item.id}>
                  <strong>{item.name}</strong> - Out of Stock
                </li>
              ))}
            </ul>

            <p>
              Please return to your cart and remove these products
              before continuing.
            </p>

            <button onClick={() => navigate("/cart")}>
              Return to Cart
            </button>
          </div>
        </div>
      </main>
    );
  }

  const isCard =
    checkoutData.paymentMethod === "international-card";

  const handleSubmit = (event) => {
    event.preventDefault();

    // Check stock again before continuing
    const latestUnavailableItems = getUnavailableItems(
      checkoutData.items
    );

    if (latestUnavailableItems.length > 0) {
      alert(
        "Some products are now out of stock. Please return to your cart."
      );
      navigate("/cart");
      return;
    }

    // Save only non-sensitive demo payment information
    // Never save card number, expiry date or CVV
    const paymentDetails = {
      paymentMethod: checkoutData.paymentMethod,
      paymentType: isCard
        ? "International Card"
        : localMethod === "bank-transfer"
        ? "Demo Bank Transfer"
        : "Demo Mobile Wallet",
      demoReference: "DEMO-" + Date.now().toString().slice(-8),
      paymentStatus: "Demo payment submitted",
    };

    const updatedCheckout = {
      ...checkoutData,
      paymentDetails,
    };

    localStorage.setItem(
      "ethioGlobalPendingCheckout",
      JSON.stringify(updatedCheckout)
    );

    navigate("/payment-review");
  };

  return (
    <main className="payment-details-page">
      <div className="payment-details-container">

        <div className="payment-details-header">
          <p className="eyebrow">PAYMENT INFORMATION</p>

          <h1>
            {isCard
              ? "Card Details"
              : "Local Payment Details"}
          </h1>

          <p>
            Complete the demo payment information below.
          </p>
        </div>

        <section className="payment-details-card">

          <div className="details-order-total">
            <span>Amount to Pay</span>
            <strong>
              ${Number(checkoutData.total).toFixed(2)}
            </strong>
          </div>

          <form onSubmit={handleSubmit}>

            {isCard ? (
              <>
                <h2>International Card</h2>

                <div className="demo-warning">
                  Demo only. Never enter real card details.
                  Use fictional test information.
                </div>

                <label>Cardholder Name</label>
                <input
                  name="cardholder"
                  type="text"
                  placeholder="Demo Customer"
                  required
                />

                <label>Card Number</label>
                <input
                  name="cardNumber"
                  type="text"
                  inputMode="numeric"
                  placeholder="0000 0000 0000 0000"
                  maxLength="19"
                  required
                />

                <div className="details-input-row">
                  <div>
                    <label>Expiry Date</label>
                    <input
                      name="expiry"
                      type="text"
                      placeholder="MM/YY"
                      maxLength="5"
                      required
                    />
                  </div>

                  <div>
                    <label>CVV</label>
                    <input
                      name="cvv"
                      type="text"
                      inputMode="numeric"
                      placeholder="000"
                      maxLength="4"
                      required
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2>Choose Local Payment Type</h2>

                <label>Payment Option</label>

                <select
                  value={localMethod}
                  onChange={(event) =>
                    setLocalMethod(event.target.value)
                  }
                >
                  <option value="bank-transfer">
                    Bank Transfer
                  </option>

                  <option value="mobile-wallet">
                    Mobile Wallet
                  </option>
                </select>

                {localMethod === "bank-transfer" ? (
                  <>
                    <div className="demo-bank-info">
                      <h3>Demo Bank Information</h3>
                      <p>Bank: ETHIOGLOBAL Demo Bank</p>
                      <p>Account Name: ETHIOGLOBAL DEMO</p>
                      <p>Account Number: DEMO-000000</p>

                      <small>
                        Fictional details for demonstration only.
                        Do not transfer real money.
                      </small>
                    </div>

                    <label>Demo Transaction Reference</label>

                    <input
                      name="transactionReference"
                      type="text"
                      placeholder="Enter DEMO-REFERENCE"
                      required
                    />
                  </>
                ) : (
                  <>
                    <div className="demo-bank-info">
                      <h3>Demo Mobile Wallet</h3>
                      <p>Wallet: ETHIOGLOBAL Demo Wallet</p>
                      <p>Number: 0000000000</p>

                      <small>
                        Fictional wallet details. No real transfer
                        will be made.
                      </small>
                    </div>

                    <label>Demo Transaction Reference</label>

                    <input
                      name="transactionReference"
                      type="text"
                      placeholder="Enter DEMO-REFERENCE"
                      required
                    />
                  </>
                )}
              </>
            )}

            <div className="demo-payment-notice">
              <strong>Demo Payment</strong>

              <p>
                This form simulates a payment process.
                No money will be charged or transferred.
              </p>
            </div>

            <button
              type="submit"
              className="submit-demo-payment"
            >
              Continue to Review
            </button>

            <button
              type="button"
              className="back-payment-button"
              onClick={() => navigate("/payment")}
            >
              Back to Payment Methods
            </button>

          </form>
        </section>
      </div>
    </main>
  );
}

export default PaymentDetails;
