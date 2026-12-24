
import { useState } from "react";
import {
  FaShoppingBag,
  FaClipboardList,
  FaClock,
  FaTruck,
  FaCheckCircle,
  FaUser,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaBoxOpen,
  FaArrowRight,
} from "react-icons/fa";

import "./ManageOrders.css";

function ManageOrders() {
  const [orders, setOrders] = useState(() => {
    return JSON.parse(
      localStorage.getItem("ethioGlobalOrders") || "[]"
    );
  });

  const handleStatusChange = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.orderId === orderId
        ? { ...order, status: newStatus }
        : order
    );

    setOrders(updatedOrders);

    localStorage.setItem(
      "ethioGlobalOrders",
      JSON.stringify(updatedOrders)
    );
  };

  const getStatus = (status) => status || "Order Received";

  const getStatusClass = (status) => {
    return getStatus(status).toLowerCase().replace(/\s+/g, "-");
  };

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) =>
      getStatus(order.status) === "Order Received"
  ).length;

  const processingOrders = orders.filter(
    (order) => order.status === "Processing"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const summaryCards = [
    {
      title: "Total Orders",
      value: totalOrders,
      icon: <FaClipboardList />,
      className: "total",
    },
    {
      title: "New Orders",
      value: pendingOrders,
      icon: <FaClock />,
      className: "pending",
    },
    {
      title: "Processing",
      value: processingOrders,
      icon: <FaTruck />,
      className: "processing",
    },
    {
      title: "Delivered",
      value: deliveredOrders,
      icon: <FaCheckCircle />,
      className: "delivered",
    },
  ];

  return (
    <main className="manage-orders-page">
      <div className="manage-orders-container">

        {/* Page Heading */}
        <section className="manage-orders-heading">
          <div>
            <p className="manage-orders-eyebrow">
              ETHIOGLOBAL / ADMINISTRATION
            </p>

            <h1>Manage Orders</h1>

            <p className="manage-orders-description">
              Monitor customer purchases and manage
              order fulfillment from one place.
            </p>
          </div>

          <div className="manage-orders-heading-icon">
            <FaShoppingBag />
          </div>
        </section>

        {/* Summary Cards */}
        <section className="manage-orders-stats">
          {summaryCards.map((card) => (
            <div
              className="manage-orders-stat-card"
              key={card.title}
            >
              <div className={`manage-stat-icon ${card.className}`}>
                {card.icon}
              </div>

              <div>
                <span>{card.title}</span>
                <h2>{card.value}</h2>
              </div>
            </div>
          ))}
        </section>

        {/* Orders Section */}
        <section className="manage-orders-list-section">

          <div className="manage-orders-section-heading">
            <div>
              <h2>Customer Orders</h2>
              <p>
                Review orders and update their delivery progress.
              </p>
            </div>

            <span className="manage-orders-count">
              {totalOrders} Orders
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="no-orders">
              <div className="no-orders-icon">
                <FaBoxOpen />
              </div>

              <h2>No Orders Found</h2>

              <p>
                Customer orders will appear here when
                someone purchases a product.
              </p>
            </div>
          ) : (
            <div className="manage-orders-list">

              {orders.slice().reverse().map((order) => {
                const status = getStatus(order.status);

                return (
                  <article
                    className="manage-order-card"
                    key={order.orderId}
                  >

                    {/* Order Header */}
                    <div className="manage-order-header">
                      <div className="manage-order-title">
                        <div className="manage-order-icon">
                          <FaShoppingBag />
                        </div>

                        <div>
                          <small>ORDER ID</small>
                          <h3>{order.orderId}</h3>
                        </div>
                      </div>

                      <span
                        className={`order-status ${getStatusClass(status)}`}
                      >
                        {status}
                      </span>
                    </div>

                    {/* Customer Details */}
                    <div className="manage-order-details">
                      <div className="manage-order-info">
                        <FaUser />
                        <div>
                          <small>Customer</small>
                          <strong>
                            {order.customer?.fullName || "Customer"}
                          </strong>
                        </div>
                      </div>

                      <div className="manage-order-info">
                        <FaEnvelope />
                        <div>
                          <small>Email Address</small>
                          <strong>
                            {order.customer?.email || "Not provided"}
                          </strong>
                        </div>
                      </div>

                      <div className="manage-order-info">
                        <FaMapMarkerAlt />
                        <div>
                          <small>Delivery Location</small>
                          <strong>
                            {[
                              order.customer?.city,
                              order.customer?.country,
                            ].filter(Boolean).join(", ") || "Not provided"}
                          </strong>
                        </div>
                      </div>

                      <div className="manage-order-info">
                        <FaCalendarAlt />
                        <div>
                          <small>Order Date</small>
                          <strong>
                            {order.orderDate || "Not available"}
                          </strong>
                        </div>
                      </div>
                    </div>

                    {/* Products */}
                    <div className="manage-order-products">
                      <h4>
                        <FaBoxOpen /> Ordered Products
                      </h4>

                      <div className="manage-product-list">
                        {(order.items || []).map((item, index) => (
                          <div
                            className="manage-product-item"
                            key={item.id || `${item.name}-${index}`}
                          >
                            <span>{item.name}</span>
                            <strong>× {item.quantity}</strong>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="manage-order-footer">
                      <div className="manage-order-total">
                        <small>ORDER TOTAL</small>
                        <strong>
                          ${Number(order.total || 0).toFixed(2)}
                        </strong>
                      </div>

                      <div className="update-order-status">
                        <label htmlFor={`status-${order.orderId}`}>
                          Update Delivery Status
                        </label>

                        <select
                          id={`status-${order.orderId}`}
                          value={status}
                          onChange={(event) =>
                            handleStatusChange(
                              order.orderId,
                              event.target.value
                            )
                          }
                        >
                          <option value="Order Received">
                            Order Received
                          </option>

                          <option value="Processing">
                            Processing
                          </option>

                          <option value="Shipped">
                            Shipped
                          </option>

                          <option value="Delivered">
                            Delivered
                          </option>
                        </select>
                      </div>
                    </div>

                  </article>
                );
              })}

            </div>
          )}
        </section>

      </div>
    </main>
  );
}

export default ManageOrders;
