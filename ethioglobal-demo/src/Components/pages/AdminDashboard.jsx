
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaShoppingBag,
  FaUsers,
  FaDollarSign,
  FaCreditCard,
  FaBox,
  FaArrowRight,
} from "react-icons/fa";

import "./AdminDashboard.css";

function AdminDashboard() {
  // Get saved orders
  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem("ethioGlobalOrders") || "[]")
  );

  // Calculate total order value (demo data)
  const totalSales = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  // Count unique customers
  const customers = [
    ...new Set(
      orders
        .map((order) => order.customer?.email)
        .filter(Boolean)
    ),
  ];

  // Update order status
  const handleStatusChange = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.orderId === orderId
        ? {
            ...order,
            orderStatus: newStatus,
            status: newStatus,
          }
        : order
    );

    localStorage.setItem(
      "ethioGlobalOrders",
      JSON.stringify(updatedOrders)
    );

    setOrders(updatedOrders);
  };

  const getOrderStatus = (order) => {
    return order.orderStatus || order.status || "Pending";
  };

  return (
    <main className="admin-dashboard">
      <div className="admin-container">

        {/* Dashboard Heading */}
        <p className="eyebrow">ETHIOGLOBAL ADMIN</p>

        <h1>Admin Dashboard</h1>

        <p className="admin-description">
          Manage your marketplace and monitor business activity.
        </p>

        {/* Dashboard Statistics */}
        <div className="admin-stats">

          <div className="admin-stat-card">
            <FaShoppingBag />
            <h3>Total Orders</h3>
            <p>{orders.length}</p>
          </div>

          <div className="admin-stat-card">
            <FaUsers />
            <h3>Total Customers</h3>
            <p>{customers.length}</p>
          </div>

          <div className="admin-stat-card">
            <FaDollarSign />
            <h3>Demo Order Value</h3>
            <p>${totalSales.toFixed(2)}</p>
          </div>

        </div>

        {/* Recent Orders */}
        <section className="admin-orders-section">

          <div className="admin-section-heading">
            <div>
              <h2>Order Management</h2>
              <p>Review customer orders and manage delivery progress.</p>
            </div>

            <span>{orders.length} Orders</span>
          </div>

          {orders.length === 0 ? (
            <p className="no-admin-orders">
              No orders available yet.
            </p>
          ) : (
            <div className="admin-orders-list">

              {[...orders].reverse().map((order) => (
                <article
                  className="admin-order-card"
                  key={order.orderId}
                >

                  {/* Order Information */}
                  <div className="admin-order-left">

                    <div className="admin-order-title">
                      <FaBox />

                      <div>
                        <small>ORDER ID</small>
                        <h3>{order.orderId}</h3>
                      </div>
                    </div>

                    <p>
                      <strong>Customer:</strong>{" "}
                      {order.customer?.fullName || "Customer"}
                    </p>

                    <p>
                      <strong>Email:</strong>{" "}
                      {order.customer?.email || "Not provided"}
                    </p>

                    <p>
                      <strong>Date:</strong>{" "}
                      {order.orderDate || "Not available"}
                    </p>

                  </div>

                  {/* Order Status and Total */}
                  <div className="admin-order-info">

                    <strong className="admin-order-price">
                      ${Number(order.total || 0).toFixed(2)}
                    </strong>

                    <label htmlFor={`status-${order.orderId}`}>
                      Order Status
                    </label>

                    <select
                      id={`status-${order.orderId}`}
                      value={getOrderStatus(order)}
                      onChange={(event) =>
                        handleStatusChange(
                          order.orderId,
                          event.target.value
                        )
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>

                    <Link
                      to={`/order-details/${order.orderId}`}
                      className="admin-view-order"
                    >
                      View Details <FaArrowRight />
                    </Link>

                  </div>

                  {/* Payment Information */}
                  <div className="admin-order-payment">

                    <h4>
                      <FaCreditCard /> Payment Information
                    </h4>

                    <p>
                      <strong>Method:</strong>{" "}
                      {order.paymentMethod || "Not provided"}
                    </p>

                    <p>
                      <strong>Type:</strong>{" "}
                      {order.paymentDetails?.paymentType ||
                        "Not provided"}
                    </p>

                    <p>
                      <strong>Reference:</strong>{" "}
                      {order.paymentDetails?.demoReference ||
                        "Not available"}
                    </p>

                    <p>
                      <strong>Payment Status:</strong>{" "}
                      {order.paymentDetails?.paymentStatus ||
                        order.paymentStatus ||
                        "Demo only"}
                    </p>

                    <small>
                      Demo payment — no real money processed.
                    </small>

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

export default AdminDashboard;
