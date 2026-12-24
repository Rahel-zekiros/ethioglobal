
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../Components/context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { cartItems } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown("");
  };

  const toggleDropdown = (name) => {
    setActiveDropdown((current) =>
      current === name ? "" : name
    );
  };

  return (
    <header className="site-header">
      <div className="announcement">
        Discover Ethiopia. Shop Authentic. Delivered Worldwide.
      </div>

      <nav className="navbar">
        <Link className="logo" to="/" onClick={closeMenu}>
          ETHIO<span>GLOBAL</span>
        </Link>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/shop" onClick={closeMenu}>Shop</Link>
          <Link to="/artisans" onClick={closeMenu}>Our Artisans</Link>
          <Link to="/about" onClick={closeMenu}>About Us</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>

          {/* Customer Dropdown */}
          <div className={`nav-dropdown ${activeDropdown === "customer" ? "open" : ""}`}>
            <button
              className="dropdown-button"
              onClick={() => toggleDropdown("customer")}
            >
              Customer ▾
            </button>

            <div className="dropdown-menu">
              <Link to="/customer-dashboard" onClick={closeMenu}>Customer Dashboard</Link>
              <Link to="/profile" onClick={closeMenu}>My Profile</Link>
              <Link to="/my-orders" onClick={closeMenu}>My Orders</Link>
              <Link to="/track-order" onClick={closeMenu}>Track Order</Link>
            </div>
          </div>

          {/* Admin Dropdown */}
          <div className={`nav-dropdown ${activeDropdown === "admin" ? "open" : ""}`}>
            <button
              className="dropdown-button"
              onClick={() => toggleDropdown("admin")}
            >
              Admin ▾
            </button>

            <div className="dropdown-menu">
              <Link to="/admin" onClick={closeMenu}>Admin Dashboard</Link>
              <Link to="/manage-products" onClick={closeMenu}>Manage Products</Link>
              <Link to="/manage-orders" onClick={closeMenu}>Manage Orders</Link>
            </div>
          </div>

          {/* Artisan Dropdown */}
          <div className={`nav-dropdown ${activeDropdown === "artisan" ? "open" : ""}`}>
            <button
              className="dropdown-button"
              onClick={() => toggleDropdown("artisan")}
            >
              Artisan ▾
            </button>

            <div className="dropdown-menu">
              <Link to="/artisan-dashboard" onClick={closeMenu}>Artisan Dashboard</Link>
              <Link to="/artisan-profile" onClick={closeMenu}>My Profile</Link>
              <Link to="/artisan-products" onClick={closeMenu}>My Products</Link>
              <Link to="/artisan-add-product" onClick={closeMenu}>Add New Product</Link>
              <Link to="/artisan-orders" onClick={closeMenu}>My Orders</Link>
              <Link to="/artisan-earnings" onClick={closeMenu}>My Earnings</Link>
            </div>
          </div>

          <Link className="cart-link" to="/cart" onClick={closeMenu}>
            🛒 Cart ({cartCount})
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
