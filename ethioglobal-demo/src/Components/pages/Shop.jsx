
import { useState, useEffect } from "react";
import Products from "../products/Products";
import productsData from "../data/products";
import "./Shop.css";

// Read products from Local Storage
const getProducts = () => {
  try {
    const savedProducts = localStorage.getItem("ethioGlobalProducts");

    return savedProducts
      ? JSON.parse(savedProducts)
      : productsData;
  } catch (error) {
    console.error("Error loading products:", error);
    return productsData;
  }
};

function Shop() {
  const [products, setProducts] = useState(getProducts);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // Refresh products when Shop page becomes active
  useEffect(() => {
    const refreshProducts = () => {
      setProducts(getProducts());
    };

    window.addEventListener("focus", refreshProducts);
    window.addEventListener("pageshow", refreshProducts);
    window.addEventListener("storage", refreshProducts);

    return () => {
      window.removeEventListener("focus", refreshProducts);
      window.removeEventListener("pageshow", refreshProducts);
      window.removeEventListener("storage", refreshProducts);
    };
  }, []);

  // Get categories dynamically from products
  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    ),
  ];

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sort products by price
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA =
      parseFloat(String(a.price).replace(/[^0-9.]/g, "")) || 0;

    const priceB =
      parseFloat(String(b.price).replace(/[^0-9.]/g, "")) || 0;

    if (sortOrder === "low-high") return priceA - priceB;
    if (sortOrder === "high-low") return priceB - priceA;

    return 0;
  });

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSortOrder("default");
  };

  const hasActiveFilters =
    searchTerm !== "" ||
    selectedCategory !== "All" ||
    sortOrder !== "default";

  return (
    <main className="shop-page">
      <section className="shop-hero">
        <p className="eyebrow">EXPLORE OUR COLLECTION</p>

        <h1>Shop Authentic Ethiopian Products</h1>

        <p>
          Discover unique handmade treasures created
          by talented Ethiopian artisans.
          Bringing Ethiopia's culture closer to the world.
        </p>
      </section>

      {/* Shop Filters */}
      <section className="shop-toolbar">
        <div className="shop-toolbar-heading">
          <div>
            <p className="eyebrow">FIND YOUR FAVORITE</p>
            <h2>Explore Our Collection</h2>
          </div>

          <span className="shop-results-count">
            {sortedProducts.length} Products Found
          </span>
        </div>

        <div className="shop-filter-controls">
          {/* Search */}
          <div className="shop-search-box">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          {/* Category Filter */}
          <select
            className="shop-filter-select"
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>

          {/* Price Sorting */}
          <select
            className="shop-filter-select"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="default">Default Sorting</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="clear-filters-btn"
              onClick={handleClearFilters}
            >
              Clear Filters
            </button>
          )}
        </div>
      </section>

      <Products products={sortedProducts} />
    </main>
  );
}

export default Shop;
