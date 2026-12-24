
import { useEffect, useState } from "react";
import "./ArtisanOrders.css";

function ArtisanOrders() {
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    const savedArtisan = JSON.parse(
      localStorage.getItem("ethioGlobalArtisan") || "{}"
    );

    const savedOrders = JSON.parse(
      localStorage.getItem("ethioGlobalOrders") || "[]"
    );

    const artisanEmail = savedArtisan.email
      ?.toLowerCase()
      .trim();

    if (!artisanEmail) {
      setOrders([]);
      return;
    }

    const myOrders = savedOrders
      .map((order) => {
        const myItems = (order.items || []).filter(
          (item) =>
            item.artisanEmail?.toLowerCase().trim() ===
            artisanEmail
        );

        if (myItems.length === 0) return null;

        const myTotal = myItems.reduce((total, item) => {
          const price = Number(
            String(item.price).replace("$", "")
          );

          return total + price * item.quantity;
        }, 0);

        return {
          ...order,
          items: myItems,
          artisanTotal: myTotal,
        };
      })
      .filter(Boolean);

    setOrders(myOrders);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = (orderId, newStatus) => {
    const savedOrders = JSON.parse(
      localStorage.getItem("ethioGlobalOrders") || "[]"
    );

    const updatedOrders = savedOrders.map((order) =>
      order.orderId === orderId
        ? { ...order, status: newStatus }
        : order
    );

    localStorage.setItem(
      "ethioGlobalOrders",
      JSON.stringify(updatedOrders)
    );

    loadOrders();
  };

  return (
    <main className="artisan-orders-page">
      <div className="artisan-orders-header">
        <p className="eyebrow">ARTISAN WORKSPACE</p>
        <h1>My Orders</h1>
        <p>Manage orders containing your handmade products.</p>
      </div>

      <div className="artisan-orders-summary">
        <div>
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="artisan-orders-empty">
          <h2>No Orders Yet</h2>
          <p>
            You have not received any orders for your products yet.
          </p>
        </div>
      ) : (
        <div className="artisan-orders-list">
          {orders.map((order) => (
            <div className="artisan-order-card" key={order.orderId}>
              <div className="artisan-order-top">
                <div>
                  <span>ORDER ID</span>
                  <h3>{order.orderId}</h3>
                </div>

                <span className="artisan-order-status">
                  {order.status || "Pending"}
                </span>
              </div>

              <div className="artisan-order-customer">
                <h4>Customer Information</h4>
                <p><strong>Name:</strong> {order.customer.fullName}</p>
                <p><strong>Email:</strong> {order.customer.email}</p>
                <p><strong>Phone:</strong> {order.customer.phone}</p>
                <p>
                  <strong>Address:</strong>{" "}
                  {order.customer.address}, {order.customer.city},{" "}
                  {order.customer.country}
                </p>
              </div>

              <div className="artisan-order-products">
                <h4>My Products in This Order</h4>

                {order.items.map((item) => (
                  <div className="artisan-order-product" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div>
                      <strong>{item.name}</strong>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: {item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="artisan-order-bottom">
                <span>Order Date: {order.orderDate}</span>
                <strong>
                  My Total: ${order.artisanTotal.toFixed(2)}
                </strong>
              </div>

              <div className="artisan-update-status">
                <label>Update Order Status</label>

                <select
                  value={order.status || "Pending"}
                  onChange={(event) =>
                    updateStatus(order.orderId, event.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default ArtisanOrders;
