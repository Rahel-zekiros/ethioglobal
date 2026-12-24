
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  FaShoppingBag,
  FaClock,
  FaTruck,
  FaCheckCircle,
  FaUserCircle,
  FaClipboardList,
  FaSearchLocation,
  FaStore,
} from "react-icons/fa";
import "./CustomerDashboard.css";

function CustomerDashboard() {
  const [orders, setOrders] = useState([]);
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const loadDashboardData = () => {
      const savedOrders = JSON.parse(
        localStorage.getItem("ethioGlobalOrders") || "[]"
      );

      const savedProfile = JSON.parse(
        localStorage.getItem("ethioGlobalCustomerProfile") || "null"
      );

      setOrders(savedOrders);
      setCustomer(
        savedProfile ||
        savedOrders[savedOrders.length - 1]?.customer ||
        null
      );
    };

    loadDashboardData();

    window.addEventListener("storage", loadDashboardData);

    return () => {
      window.removeEventListener("storage", loadDashboardData);
    };
  }, []);

  const totalOrders = orders.length;

  const pendingOrders = orders.filter((order) => {
    const status = (order.status || "Pending").toLowerCase();
    return ["pending", "order received", "processing"].includes(status);
  }).length;

  const shippedOrders = orders.filter((order) => {
    const status = (order.status || "").toLowerCase();
    return ["shipped", "in transit"].includes(status);
  }).length;

  const deliveredOrders = orders.filter(
    (order) => (order.status || "").toLowerCase() === "delivered"
  ).length;

  const recentOrders = [...orders].reverse().slice(0, 3);

  return (
    <main className="customer-dashboard">
      <div className="customer-dashboard-container">

        {/* Welcome Section */}
        <section className="customer-welcome">
          <div className="customer-welcome-content">
            <p className="eyebrow">ETHIOGLOBAL CUSTOMER SPACE</p>

            <h1>
              Welcome Back
              {customer?.fullName
                ? `, ${customer.fullName}`
                : "!"}
            </h1>

            <p>
              Your journey through Ethiopia's heritage starts here.
              Manage your account and follow your purchases.
            </p>
          </div>

          <Link to="/shop" className="customer-shop-button">
            <FaStore />
            Continue Shopping
          </Link>
        </section>

        {/* Statistics */}
        <section className="customer-stats">

          <div className="customer-stat-card">
            <div className="customer-stat-icon">
              <FaShoppingBag />
            </div>
            <h2>{totalOrders}</h2>
            <p>Total Orders</p>
          </div>

          <div className="customer-stat-card">
            <div className="customer-stat-icon pending-icon">
              <FaClock />
            </div>
            <h2>{pendingOrders}</h2>
            <p>Pending Orders</p>
          </div>

          <div className="customer-stat-card">
            <div className="customer-stat-icon shipped-icon">
              <FaTruck />
            </div>
            <h2>{shippedOrders}</h2>
            <p>Shipped Orders</p>
          </div>

          <div className="customer-stat-card">
            <div className="customer-stat-icon delivered-icon">
              <FaCheckCircle />
            </div>
            <h2>{deliveredOrders}</h2>
            <p>Delivered Orders</p>
          </div>

        </section>

        {/* Quick Actions */}
        <section className="customer-quick-actions">
          <div className="customer-heading">
            <p className="customer-section-label">YOUR ACCOUNT</p>
            <h2>Quick Actions</h2>
          </div>

          <div className="customer-action-grid">

            <Link to="/profile" className="customer-action-card">
              <FaUserCircle />
              <span>My Profile</span>
              <small>Manage your information</small>
            </Link>

            <Link to="/my-orders" className="customer-action-card">
              <FaClipboardList />
              <span>My Orders</span>
              <small>View your purchases</small>
            </Link>

            <Link to="/track-order" className="customer-action-card">
              <FaSearchLocation />
              <span>Track Order</span>
              <small>Check delivery status</small>
            </Link>

            <Link to="/shop" className="customer-action-card">
              <FaStore />
              <span>Explore Shop</span>
              <small>Discover handmade products</small>
            </Link>

          </div>
        </section>

        {/* Recent Orders */}
        <section className="customer-recent-orders">
          <div className="customer-section-heading">
            <div>
              <p className="customer-section-label">ORDER ACTIVITY</p>
              <h2>Recent Orders</h2>
              <p>Your latest purchases</p>
            </div>

            <Link to="/my-orders">View All Orders →</Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="customer-empty-orders">
              <FaShoppingBag />
              <h3>No Orders Yet</h3>
              <p>
                Your purchases will appear here when you
                place your first order.
              </p>
              <Link to="/shop">Start Shopping</Link>
            </div>
          ) : (
            <div className="customer-recent-list">
              {recentOrders.map((order) => {
                const status = order.status || "Pending";
                const statusClass = status.toLowerCase().replace(/\s+/g, "-");

                return (
                  <div
                    className="customer-recent-card"
                    key={order.orderId}
                  >
                    <div className="customer-recent-info">
                      <strong>{order.orderId}</strong>
                      <p>{order.orderDate}</p>
                      <small>
                        {order.items?.length || 0} product types
                      </small>
                    </div>

                    <div className="customer-recent-right">
                      <strong>
                        ${Number(order.total || 0).toFixed(2)}
                      </strong>

                      <span
                        className={`customer-order-status ${statusClass}`}
                      >
                        {status}
                      </span>

                      <Link to={`/order-details/${order.orderId}`}>
                        Details
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}

export default CustomerDashboard;
