
import { Link } from "react-router-dom";
import { useCart } from "../../Components/context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { cartItems } = useCart();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="site-header">
      <div className="announcement">
        Discover Ethiopia. Shop Authentic. Delivered Worldwide.
      </div>

      <nav className="navbar">
        <Link className="logo" to="/">
          ETHIO<span>GLOBAL</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/artisans">Our Artisans</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>

          <div className="nav-dropdown">
            <button className="dropdown-button">
              Customer ▾
            </button>
            <div className="dropdown-menu">
              <Link to="/customer-dashboard">Customer Dashboard</Link>
              <Link to="/profile">My Profile</Link>
              <Link to="/my-orders">My Orders</Link>
              <Link to="/track-order">Track Order</Link>
            </div>
          </div>

          <div className="nav-dropdown">
            <button className="dropdown-button">
              Admin ▾
            </button>
            <div className="dropdown-menu">
              <Link to="/admin">Admin Dashboard</Link>
              <Link to="/manage-products">Manage Products</Link>
              <Link to="/manage-orders">Manage Orders</Link>
            </div>
          </div>

          <div className="nav-dropdown">
            <button className="dropdown-button">
              Artisan ▾
            </button>
            <div className="dropdown-menu">
              <Link to="/artisan-dashboard">Artisan Dashboard</Link>
              <Link to="/artisan-profile">My Profile</Link>
              <Link to="/artisan-products">My Products</Link>
              <Link to="/artisan-add-product">Add New Product</Link>
              <Link to="/artisan-orders">My Orders</Link>
              <Link to="/artisan-earnings">My Earnings</Link>
            </div>
          </div>

          <Link className="cart-link" to="/cart">
            🛒 Cart ({cartCount})
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
