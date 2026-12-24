
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaSearch,
  FaBoxOpen,
  FaCalendarAlt,
  FaUser,
  FaCheckCircle,
  FaTruck,
  FaClipboardCheck,
  FaShoppingBag,
  FaArrowRight,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "./TrackOrder.css";

function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  const steps = [
    {
      title: "Order Received",
      description: "Your order has been successfully placed.",
      icon: <FaClipboardCheck />,
    },
    {
      title: "Processing",
      description: "Your order is being prepared by our team.",
      icon: <FaBoxOpen />,
    },
    {
      title: "Shipped",
      description: "Your package is on its way to you.",
      icon: <FaTruck />,
    },
    {
      title: "Delivered",
      description: "Your package has reached its destination.",
      icon: <FaCheckCircle />,
    },
  ];

  const getStatusIndex = (status) => {
    const normalizedStatus = (status || "Pending")
      .toLowerCase()
      .trim();

    if (normalizedStatus === "pending" ||
        normalizedStatus === "order received") return 0;

    if (normalizedStatus === "processing") return 1;

    if (normalizedStatus === "shipped" ||
        normalizedStatus === "in transit") return 2;

    if (normalizedStatus === "delivered") return 3;

    return -1;
  };

  const handleTrackOrder = (event) => {
    event.preventDefault();

    const savedOrders = JSON.parse(
      localStorage.getItem("ethioGlobalOrders") || "[]"
    );

    const foundOrder = savedOrders.find(
      (item) =>
        item.orderId?.toLowerCase() ===
        orderId.trim().toLowerCase()
    );

    if (foundOrder) {
      setOrder(foundOrder);
      setError("");
    } else {
      setOrder(null);
      setError("Order not found. Please check your Order ID.");
    }
  };

  return (
    <main className="track-order-page">
      <div className="track-order-container">

        {/* Page Heading */}
        <section className="track-order-heading">
          <p className="track-order-eyebrow">
            ETHIOGLOBAL / ORDER TRACKING
          </p>

          <h1>Track Your Order</h1>

          <p>
            Follow your Ethiopian treasures on their journey
            from our artisans to your doorstep.
          </p>
        </section>

        {/* Tracking Search */}
        <section className="track-search-card">
          <div className="track-search-icon">
            <FaSearch />
          </div>

          <div className="track-search-content">
            <h2>Where is your order?</h2>
            <p>
              Enter your Order ID below to see the latest
              delivery information.
            </p>

            <form onSubmit={handleTrackOrder}>
              <input
                type="text"
                placeholder="Example: ETH-123456"
                value={orderId}
                onChange={(event) => {
                  setOrderId(event.target.value);
                  setError("");
                  setOrder(null);
                }}
                required
              />

              <button type="submit">
                <FaSearch /> Track Order
              </button>
            </form>

            {error && (
              <div className="track-error">
                {error}
              </div>
            )}
          </div>
        </section>

        {/* Tracking Result */}
        {order && (
          <section className="tracking-result">

            {/* Order Header */}
            <div className="tracking-result-header">
              <div>
                <span>TRACKING INFORMATION</span>
                <h2>Order #{order.orderId}</h2>
              </div>

              <span className={`tracking-status ${
                getStatusIndex(order.status) === 3
                  ? "delivered"
                  : getStatusIndex(order.status) === 2
                  ? "shipped"
                  : getStatusIndex(order.status) === 1
                  ? "processing"
                  : "pending"
              }`}>
                {order.status || "Pending"}
              </span>
            </div>

            {/* Order Information */}
            <div className="tracking-info-grid">
              <div className="tracking-info-item">
                <FaCalendarAlt />
                <div>
                  <small>ORDER DATE</small>
                  <strong>{order.orderDate || "Not available"}</strong>
                </div>
              </div>

              <div className="tracking-info-item">
                <FaUser />
                <div>
                  <small>CUSTOMER</small>
                  <strong>
                    {order.customer?.fullName || "Customer"}
                  </strong>
                </div>
              </div>

              <div className="tracking-info-item">
                <FaShoppingBag />
                <div>
                  <small>ORDER TOTAL</small>
                  <strong>
                    ${Number(order.total || 0).toFixed(2)}
                  </strong>
                </div>
              </div>

              <div className="tracking-info-item">
                <FaMapMarkerAlt />
                <div>
                  <small>DESTINATION</small>
                  <strong>
                    {[
                      order.customer?.city,
                      order.customer?.country,
                    ].filter(Boolean).join(", ") || "Not available"}
                  </strong>
                </div>
              </div>
            </div>

            {/* Delivery Progress */}
            <div className="tracking-progress-card">
              <div className="tracking-progress-heading">
                <div>
                  <h3>Delivery Progress</h3>
                  <p>Follow each stage of your order journey.</p>
                </div>
              </div>

              {getStatusIndex(order.status) === -1 ? (
                <p className="tracking-status-note">
                  Current status: {order.status}. Please contact
                  our team for more information.
                </p>
              ) : (
                <div className="tracking-timeline">
                  {steps.map((step, index) => {
                    const currentStep = getStatusIndex(order.status);
                    const completed = index <= currentStep;

                    return (
                      <div
                        className={`tracking-step ${
                          completed ? "completed" : ""
                        }`}
                        key={step.title}
                      >
                        <div className="tracking-step-icon">
                          {step.icon}
                        </div>

                        <div className="tracking-step-content">
                          <h4>{step.title}</h4>
                          <p>{step.description}</p>
                          {index === currentStep && (
                            <span className="tracking-current-label">
                              CURRENT STATUS
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* View Details */}
            <div className="tracking-result-footer">
              <p>Thank you for supporting Ethiopian artisans.</p>

              <Link to={`/order-details/${order.orderId}`}>
                View Full Order Details <FaArrowRight />
              </Link>
            </div>

          </section>
        )}

        {/* Help Section */}
        {!order && !error && (
          <section className="track-help-card">
            <FaBoxOpen />
            <h3>Need help with your order?</h3>
            <p>
              You can find your Order ID in your order confirmation
              or in your My Orders page.
            </p>

            <Link to="/my-orders">
              View My Orders <FaArrowRight />
            </Link>
          </section>
        )}

      </div>
    </main>
  );
}

export default TrackOrder;
