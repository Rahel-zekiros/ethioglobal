
import { useState, useEffect } from "react";
import "./MyProducts.css";

function MyProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const savedProducts = JSON.parse(
      localStorage.getItem("ethioGlobalProducts") || "[]"
    );

    const savedArtisan = JSON.parse(
      localStorage.getItem("ethioGlobalArtisan") || "{}"
    );

    // Show only products belonging to this artisan
    const myProducts = savedProducts.filter(
      (product) => product.artisanEmail === savedArtisan.email
    );

    setProducts(myProducts);
  }, []);

  return (
    <main className="my-products-page">
      <div className="my-products-header">
        <div>
          <p className="eyebrow">ARTISAN WORKSPACE</p>
          <h1>My Products</h1>
          <p>Manage and showcase your handmade products.</p>
        </div>

        <div className="my-products-count">
          <span>Total Products</span>
          <h2>{products.length}</h2>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="my-products-empty">
          <h2>No Products Yet</h2>
          <p>
            You have not added any products yet.
            Start by adding your first handmade product.
          </p>
        </div>
      ) : (
        <div className="my-products-grid">
          {products.map((product) => (
            <div className="my-product-card" key={product.id}>
              <img
                src={product.image}
                alt={product.name}
              />

              <div className="my-product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default MyProducts;
