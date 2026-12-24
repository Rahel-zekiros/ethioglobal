
import { useEffect, useState } from "react";
import "./ArtisanDashboard.css";

function ArtisanDashboard() {
  const [artisan, setArtisan] = useState(() => {
    const savedArtisan = localStorage.getItem("ethioGlobalArtisan");

    return savedArtisan
      ? JSON.parse(savedArtisan)
      : {
          name: "",
          email: "",
          location: "",
          craftType: "",
          phone: "",
          bio: "",
          image: "",
        };
  });

  const [message, setMessage] = useState("");

  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    earnings: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);

  const loadDashboardData = (email) => {
    const artisanEmail = email?.toLowerCase().trim();

    const savedProducts = JSON.parse(
      localStorage.getItem("ethioGlobalProducts") || "[]"
    );

    const savedOrders = JSON.parse(
      localStorage.getItem("ethioGlobalOrders") || "[]"
    );

    if (!artisanEmail) {
      setStats({ products: 0, orders: 0, earnings: 0 });
      setRecentOrders([]);
      return;
    }

    // Count this artisan's products
    const myProducts = savedProducts.filter(
      (product) =>
        product.artisanEmail?.toLowerCase().trim() === artisanEmail
    );

    // Find orders containing this artisan's products
    const myOrders = savedOrders
      .map((order) => {
        const myItems = (order.items || []).filter(
          (item) =>
            item.artisanEmail?.toLowerCase().trim() === artisanEmail
        );

        if (myItems.length === 0) return null;

        const artisanTotal = myItems.reduce((total, item) => {
          const price = Number(
            String(item.price).replace("$", "")
          );

          return total + price * Number(item.quantity || 1);
        }, 0);

        return {
          ...order,
          items: myItems,
          artisanTotal,
        };
      })
      .filter(Boolean);

    // Calculate delivered earnings
    const totalEarnings = myOrders
      .filter((order) => order.status === "Delivered")
      .reduce(
        (total, order) => total + order.artisanTotal,
        0
      );

    setStats({
      products: myProducts.length,
      orders: myOrders.length,
      earnings: totalEarnings,
    });

    setRecentOrders(myOrders.slice().reverse().slice(0, 3));
  };

  useEffect(() => {
    loadDashboardData(artisan.email);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setArtisan((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    localStorage.setItem(
      "ethioGlobalArtisan",
      JSON.stringify(artisan)
    );

    window.dispatchEvent(new Event("storage"));

    loadDashboardData(artisan.email);

    setMessage("Your artisan profile has been saved successfully!");
  };

  return (
    <main className="artisan-dashboard">
      <div className="artisan-dashboard-container">

        <div className="artisan-dashboard-header">
          <div>
            <p className="eyebrow">ETHIOGLOBAL ARTISAN PORTAL</p>
            <h1>Welcome, {artisan.name || "Artisan"}!</h1>
            <p>
              Manage your artisan business and track your marketplace
              activity.
            </p>
          </div>

          <div className="artisan-dashboard-badge">
            Artisan Account
          </div>
        </div>

        {/* Dashboard Statistics */}
        <div className="artisan-dashboard-stats">

          <div className="artisan-stat-card">
            <span>My Products</span>
            <h2>{stats.products}</h2>
          </div>

          <div className="artisan-stat-card">
            <span>My Orders</span>
            <h2>{stats.orders}</h2>
          </div>

          <div className="artisan-stat-card">
            <span>Total Earnings</span>
            <h2>${stats.earnings.toFixed(2)}</h2>
          </div>

        </div>

        {/* Recent Orders */}
        <section className="artisan-recent-orders">
          <div className="artisan-section-heading">
            <h2>Recent Orders</h2>
            <p>Latest orders containing your products.</p>
          </div>

          {recentOrders.length === 0 ? (
            <p className="artisan-no-orders">
              No orders available yet.
            </p>
          ) : (
            <div className="artisan-recent-orders-list">
              {recentOrders.map((order) => (
                <div className="artisan-recent-order-card" key={order.orderId}>
                  <div>
                    <strong>{order.orderId}</strong>
                    <p>{order.customer?.fullName || "Customer"}</p>
                    <span>{order.orderDate}</span>
                  </div>

                  <div className="artisan-recent-order-info">
                    <strong>
                      ${order.artisanTotal.toFixed(2)}
                    </strong>
                    <span>
                      {order.status || "Pending"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

       

      </div>
    </main>
  );
}

export default ArtisanDashboard;
