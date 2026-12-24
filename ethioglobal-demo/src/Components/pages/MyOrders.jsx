
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  FaShoppingBag,
  FaCalendarAlt,
  FaArrowRight,
  FaBoxOpen,
  FaClipboardList,
  FaCreditCard,
  FaReceipt,
} from "react-icons/fa";

import "./MyOrders.css";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  // Load saved orders
  useEffect(() => {
    const loadOrders = () => {
      try {
        const savedOrders = JSON.parse(
          localStorage.getItem("ethioGlobalOrders") || "[]"
        );

        setOrders(
          Array.isArray(savedOrders) ? savedOrders : []
        );
      } catch (error) {
        console.error("Could not load orders:", error);
        setOrders([]);
      }
    };

    loadOrders();

    // Refresh orders when the page becomes visible again
    window.addEventListener("focus", loadOrders);

    return () => {
      window.removeEventListener("focus", loadOrders);
    };
  }, []);

  // Display newest orders first
  const sortedOrders = [...orders].reverse();

  const getStatusClass = (status) => {
    return (status || "Pending")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  // Count all products in an order
  const getProductCount = (items = []) => {
    return items.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0
    );
  };

  return (
    <main className="my-orders-page">
      <div className="my-orders-container">

        {/* Page Heading */}
        <section className="my-orders-heading">
          <div>
            <p className="my-orders-eyebrow">
              ETHIOGLOBAL / CUSTOMER SPACE
            </p>

            <h1>My Orders</h1>

            <p>
              Keep track of your purchases and discover
              the journey of your Ethiopian treasures.
            </p>
          </div>

          <Link to="/shop" className="orders-shop-button">
            <FaShoppingBag />
            Continue Shopping
          </Link>
        </section>

        {/* Order Summary */}
        <section className="my-orders-overview">
          <div className="my-orders-overview-icon">
            <FaClipboardList />
          </div>

          <div>
            <span>YOUR PURCHASE HISTORY</span>
            <h2>{orders.length} Total Orders</h2>
            <p>All your purchases in one place.</p>
          </div>
        </section>

        {/* Orders */}
        <section className="my-orders-list-section">

          <div className="my-orders-section-heading">
            <div>
              <h2>Order History</h2>
              <p>View your recent and previous orders.</p>
            </div>

            <span>{orders.length} Orders</span>
          </div>

          {sortedOrders.length === 0 ? (
            <div className="my-orders-empty">
              <div className="empty-orders-icon">
                <FaBoxOpen />
              </div>

              <h2>No Orders Yet</h2>

              <p>
                Your shopping journey starts here.
                Explore our authentic Ethiopian handmade
                collections and your purchases will appear here.
              </p>

              <Link to="/shop">
                Explore Collection <FaArrowRight />
              </Link>
            </div>
          ) : (
            <div className="my-orders-list">

              {sortedOrders.map((order, index) => (
                <article
                  className="my-order-card"
                  key={order.orderId || index}
                >

                  {/* Order Header */}
                  <div className="my-order-card-top">

                    <div className="my-order-id">
                      <div className="my-order-icon">
                        <FaShoppingBag />
                      </div>

                      <div>
                        <small>ORDER ID</small>
                        <h3>{order.orderId || "Not available"}</h3>
                      </div>
                    </div>

                    <span
                      className={`my-order-status ${getStatusClass(
                        order.orderStatus || order.status
                      )}`}
                    >
                      {order.orderStatus || order.status || "Pending"}
                    </span>

                  </div>

                  {/* Order Information */}
                  <div className="my-order-information">

                    <div className="my-order-info-item">
                      <FaCalendarAlt />

                      <div>
                        <small>Order Date</small>
                        <strong>
                          {order.orderDate || "Not available"}
                        </strong>
                      </div>
                    </div>

                    <div className="my-order-info-item">
                      <FaBoxOpen />

                      <div>
                        <small>Products</small>
                        <strong>
                          {getProductCount(order.items)} Items
                        </strong>
                      </div>
                    </div>

                    <div className="my-order-info-item">
                      <FaShoppingBag />

                      <div>
                        <small>Customer</small>
                        <strong>
                          {order.customer?.fullName || "Customer"}
                        </strong>
                      </div>
                    </div>

                    <div className="my-order-info-item">
                      <div>
                        <small>Order Total</small>

                        <strong className="my-order-price">
                          ${Number(order.total || 0).toFixed(2)}
                        </strong>
                      </div>
                    </div>

                  </div>

                  {/* Payment Information */}
                  <div className="my-order-payment">

                    <div className="my-order-payment-heading">
                      <FaCreditCard />
                      <h3>Payment Information</h3>
                    </div>

                    <div className="my-order-payment-grid">

                      <div>
                        <small>Payment Method</small>
                        <strong>
                          {order.paymentMethod || "Not provided"}
                        </strong>
                      </div>

                      <div>
                        <small>Payment Type</small>
                        <strong>
                          {order.paymentDetails?.paymentType ||
                            "Not provided"}
                        </strong>
                      </div>

                      <div>
                        <small>Demo Reference</small>
                        <strong>
                          {order.paymentDetails?.demoReference ||
                            "Not available"}
                        </strong>
                      </div>

                      <div>
                        <small>Payment Status</small>
                        <strong>
                          {order.paymentStatus ||
                            order.paymentDetails?.paymentStatus ||
                            "Demo only"}
                        </strong>
                      </div>

                    </div>

                    <p className="my-order-demo-note">
                      <FaReceipt />
                      Demo only — no real payment processed.
                    </p>

                  </div>

                  {/* Card Footer */}
                  <div className="my-order-card-footer">

                    <span>
                      Thank you for supporting Ethiopian artisans.
                    </span>

                    <Link
                      to={`/order-details/${order.orderId}`}
                      className="my-order-details-button"
                    >
                      View Details <FaArrowRight />
                    </Link>

                  </div>

                </article>
              ))}

            </div>
          )}

        </section>

      </div>
    </main>
  );
}

export default MyOrders;
