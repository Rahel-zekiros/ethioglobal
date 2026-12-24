import { useEffect, useState } from "react";
import "./ArtisanEarnings.css";

function ArtisanEarnings() {
  const [earnings, setEarnings] = useState({
    totalOrders: 0,
    totalEarnings: 0,
    deliveredEarnings: 0,
  });

  useEffect(() => {
    const savedArtisan = JSON.parse(
      localStorage.getItem("ethioGlobalArtisan") || "{}"
    );

    const savedOrders = JSON.parse(
      localStorage.getItem("ethioGlobalOrders") || "[]"
    );

    const artisanEmail = savedArtisan.email
      ?.toLowerCase()
      .trim();

    if (!artisanEmail) return;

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
          artisanTotal: myTotal,
        };
      })
      .filter(Boolean);

    const totalEarnings = myOrders.reduce(
      (total, order) => total + order.artisanTotal,
      0
    );

    const deliveredEarnings = myOrders
      .filter((order) => order.status === "Delivered")
      .reduce(
        (total, order) => total + order.artisanTotal,
        0
      );

    setEarnings({
      totalOrders: myOrders.length,
      totalEarnings,
      deliveredEarnings,
    });
  }, []);

  return (
    <main className="artisan-earnings-page">
      <div className="artisan-earnings-header">
        <p className="eyebrow">ARTISAN WORKSPACE</p>
        <h1>My Earnings</h1>
        <p>Track your sales and earnings from your handmade products.</p>
      </div>

      <div className="artisan-earnings-grid">
        <div className="earning-card">
          <span>Total Orders</span>
          <h2>{earnings.totalOrders}</h2>
          <p>Orders containing your products</p>
        </div>

        <div className="earning-card">
          <span>Total Sales</span>
          <h2>${earnings.totalEarnings.toFixed(2)}</h2>
          <p>Total value of your orders</p>
        </div>

        <div className="earning-card">
          <span>Delivered Earnings</span>
          <h2>${earnings.deliveredEarnings.toFixed(2)}</h2>
          <p>Value of delivered orders</p>
        </div>
      </div>
    </main>
  );
}

export default ArtisanEarnings;