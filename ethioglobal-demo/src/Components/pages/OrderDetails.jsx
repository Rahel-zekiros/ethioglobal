
import { useParams, Link } from "react-router-dom";
import {
  FaBox,
  FaCalendarAlt,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowLeft,
  FaCheckCircle,
  FaTruck,
  FaCreditCard,
  FaReceipt,
} from "react-icons/fa";

import "./OrderDetails.css";

function OrderDetails() {
  const { orderId } = useParams();

  const savedOrders = JSON.parse(
    localStorage.getItem("ethioGlobalOrders") || "[]"
  );

  const order = savedOrders.find(
    (item) => item.orderId === orderId
  );

  if (!order) {
    return (
      <main className="order-details-page">
        <div className="order-not-found">
          <FaBox />
          <h1>Order Not Found</h1>
          <p>We could not find this order.</p>
          <Link to="/my-orders">Back to My Orders</Link>
        </div>
      </main>
    );
  }

  const status = order.orderStatus || order.status || "Pending";

  const steps = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
  ];

  const statusIndex = steps.indexOf(status);

  const paymentDetails = order.paymentDetails || {};

  return (
    <main className="order-details-page">
      <div className="order-details-container">

        {/* Header */}
        <div className="order-page-heading">
          <div>
            <p className="order-eyebrow">
              ETHIOGLOBAL / CUSTOMER ORDERS
            </p>
            <h1>Order Details</h1>
            <p>
              Review your order information and delivery progress.
            </p>
          </div>

          <Link to="/my-orders" className="order-back-button">
            <FaArrowLeft />
            Back to Orders
          </Link>
        </div>

        {/* Order Overview */}
        <section className="order-overview-card">
          <div className="order-overview-left">
            <div className="order-icon-box">
              <FaBox />
            </div>

            <div>
              <span>ORDER NUMBER</span>
              <h2>{order.orderId}</h2>
              <p>
                <FaCalendarAlt />
                {order.orderDate || "Date not available"}
              </p>
            </div>
          </div>

          <div
            className={`order-status-badge ${status
              .toLowerCase()
              .replace(/\s+/g, "-")}`}
          >
            {status}
          </div>
        </section>

        {/* Order Progress */}
        <section className="order-progress-card">
          <h2>Delivery Progress</h2>
          <p>Follow the progress of your order.</p>

          <div className="order-progress-steps">
            {steps.map((step, index) => (
              <div
                className={`order-progress-step ${
                  statusIndex >= index ? "completed" : ""
                }`}
                key={step}
              >
                <div className="progress-circle">
                  <FaCheckCircle />
                </div>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Main Grid */}
        <div className="order-details-grid">

          {/* Left Column */}
          <div className="order-details-main">

            {/* Ordered Products */}
            <section className="order-content-card">
              <div className="order-card-heading">
                <div>
                  <h2>Ordered Products</h2>
                  <p>Products included in this order</p>
                </div>
                <FaBox />
              </div>

              {order.items?.map((item, index) => (
                <div
                  className="order-detail-product"
                  key={item.id || index}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="order-product-info">
                    <h3>{item.name}</h3>
                    <p>Quantity: {item.quantity}</p>
                  </div>

                  <strong>
                    ${(
                      Number(item.price) * Number(item.quantity)
                    ).toFixed(2)}
                  </strong>
                </div>
              ))}
            </section>

            {/* Customer Information */}
            <section className="order-content-card">
              <div className="order-card-heading">
                <div>
                  <h2>Customer Information</h2>
                  <p>Shipping and contact details</p>
                </div>
                <FaUser />
              </div>

              <div className="customer-info-grid">
                <div>
                  <FaUser />
                  <span>
                    <small>Full Name</small>
                    <strong>
                      {order.customer?.fullName || "Not provided"}
                    </strong>
                  </span>
                </div>

                <div>
                  <FaEnvelope />
                  <span>
                    <small>Email Address</small>
                    <strong>
                      {order.customer?.email || "Not provided"}
                    </strong>
                  </span>
                </div>

                <div>
                  <FaPhone />
                  <span>
                    <small>Phone Number</small>
                    <strong>
                      {order.customer?.phone || "Not provided"}
                    </strong>
                  </span>
                </div>

                <div>
                  <FaMapMarkerAlt />
                  <span>
                    <small>Delivery Address</small>
                    <strong>
                      {order.customer?.address},{" "}
                      {order.customer?.city},{" "}
                      {order.customer?.country}
                    </strong>
                  </span>
                </div>
              </div>
            </section>

            {/* Payment Information */}
            <section className="order-content-card">
              <div className="order-card-heading">
                <div>
                  <h2>Payment Information</h2>
                  <p>Payment method and transaction details</p>
                </div>
                <FaCreditCard />
              </div>

              <div className="customer-info-grid">

                <div>
                  <FaCreditCard />
                  <span>
                    <small>Payment Method</small>
                    <strong>
                      {order.paymentMethod || "Not provided"}
                    </strong>
                  </span>
                </div>

                <div>
                  <FaReceipt />
                  <span>
                    <small>Payment Type</small>
                    <strong>
                      {paymentDetails.paymentType || "Not provided"}
                    </strong>
                  </span>
                </div>

                <div>
                  <FaReceipt />
                  <span>
                    <small>Demo Reference</small>
                    <strong>
                      {paymentDetails.demoReference || "Not available"}
                    </strong>
                  </span>
                </div>

                <div>
                  <FaCheckCircle />
                  <span>
                    <small>Payment Status</small>
                    <strong>
                      {paymentDetails.paymentStatus ||
                        order.paymentStatus ||
                        "Demo only"}
                    </strong>
                  </span>
                </div>

              </div>

              <p className="order-payment-demo-note">
                Demo only — no real payment has been processed.
              </p>
            </section>

          </div>

          {/* Right Column */}
          <aside className="order-summary-card">
            <h2>Order Summary</h2>
            <p>Payment overview</p>

            <div className="summary-line">
              <span>Products</span>
              <strong>
                {order.items?.reduce(
                  (total, item) =>
                    total + Number(item.quantity || 0),
                  0
                ) || 0}
              </strong>
            </div>

            <div className="summary-line">
              <span>Subtotal</span>
              <strong>
                ${Number(order.total || 0).toFixed(2)}
              </strong>
            </div>

            <div className="summary-line">
              <span>Shipping</span>
              <strong>Included</strong>
            </div>

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>
                ${Number(order.total || 0).toFixed(2)}
              </strong>
            </div>

            <div className="order-summary-note">
              <FaTruck />
              <span>
                Your order is being handled by ETHIOGLOBAL.
              </span>
            </div>

            <Link to="/my-orders" className="summary-back-link">
              Back to My Orders
            </Link>
          </aside>

        </div>
      </div>
    </main>
  );
}

export default OrderDetails;
