
import { Link, useLocation } from "react-router-dom";

function OrderConfirmation() {
  const location = useLocation();

  // Get information passed from PaymentReview
  const state = location.state || {};

  // Find the saved order using its Order ID
  let savedOrder = null;

  try {
    const orders = JSON.parse(
      localStorage.getItem("ethioGlobalOrders") || "[]"
    );

    if (Array.isArray(orders) && state.orderId) {
      savedOrder = orders.find(
        (order) => order.orderId === state.orderId
      );
    }
  } catch (error) {
    console.error("Could not retrieve order:", error);
  }

  // Use saved order first, then navigation state
  const customer = savedOrder?.customer || state.customer;
  const total = savedOrder?.total ?? state.total;
  const orderId = savedOrder?.orderId || state.orderId;
  const paymentMethod =
    state.paymentMethod || savedOrder?.paymentMethod;

  const paymentDetails =
    savedOrder?.paymentDetails || state.paymentDetails;

  const paymentStatus =
    savedOrder?.paymentStatus || state.paymentStatus;

  const orderStatus =
    savedOrder?.orderStatus || "Pending";

  // Protect this page
  if (!customer || !orderId) {
    return (
      <main className="confirmation-page">
        <div className="confirmation-card">
          <h1>No Order Information Found</h1>

          <p>Please complete checkout first.</p>

          <Link to="/shop" className="back-to-shop-button">
            Go to Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="confirmation-page">
      <div className="confirmation-card">

        <div className="success-icon">✓</div>

        <p className="eyebrow">ETHIOGLOBAL</p>

        <h1>Order Confirmed!</h1>

        <p className="confirmation-message">
          Thank you, {customer.fullName}!
        </p>

        <p>
          Your demo order has been created successfully.
        </p>

        <div className="order-id-box">
          <span>Order ID</span>
          <strong>{orderId}</strong>
        </div>

        {/* Order Status */}
        <div className="customer-details">
          <h2>Order Status</h2>

          <p>
            <strong>Status:</strong> {orderStatus}
          </p>

          <p>
            <strong>Payment:</strong> Demo only - No real payment processed
          </p>
        </div>

        {/* Customer Information */}
        <div className="customer-details">
          <h2>Customer Information</h2>

          <p>
            <strong>Name:</strong> {customer.fullName}
          </p>

          <p>
            <strong>Email:</strong> {customer.email}
          </p>

          <p>
            <strong>Country:</strong> {customer.country}
          </p>

          <p>
            <strong>City:</strong> {customer.city}
          </p>

          <p>
            <strong>Phone:</strong> {customer.phone}
          </p>

          <p>
            <strong>Delivery Address:</strong> {customer.address}
          </p>

          <div className="order-total">
            <strong>Order Total:</strong>

            <strong>
              ${Number(total || 0).toFixed(2)}
            </strong>
          </div>
        </div>

        {/* Payment Information */}
        <div className="customer-details payment-confirmation">
          <h2>Payment Information</h2>

          <p>
            <strong>Payment Method:</strong>{" "}
            {paymentMethod || "Not provided"}
          </p>

          <p>
            <strong>Payment Type:</strong>{" "}
            {paymentDetails?.paymentType || "Not provided"}
          </p>

          <p>
            <strong>Demo Reference:</strong>{" "}
            {paymentDetails?.demoReference || "Not available"}
          </p>

          <p>
            <strong>Payment Status:</strong>{" "}
            {paymentStatus ||
              paymentDetails?.paymentStatus ||
              "Demo only"}
          </p>

          <p className="demo-note">
            Demo only — no real payment has been processed.
          </p>
        </div>

       <div className="confirmation-actions">
  <Link to="/shop" className="back-to-shop-button">
    Continue Shopping
  </Link>

  <Link to="/my-orders" className="back-to-shop-button">
    View My Orders
  </Link>
</div>

        <p className="demo-note">
          This is a frontend demo. No real payment or shipment
          has been processed.
        </p>

      </div>
    </main>
  );
}

export default OrderConfirmation;
