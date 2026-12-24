
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

import {
  FaBars,
  FaTimes,
  FaThLarge,
  FaUserCircle,
  FaShoppingBag,
  FaMapMarkerAlt,
  FaStore,
  FaArrowLeft,
} from "react-icons/fa";

import "./CustomerLayout.css";

function CustomerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="customer-layout">

      {/* Mobile Header */}
      <header className="customer-mobile-header">
        <button
          className="customer-menu-button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <FaTimes /> : <FaBars />}
        </button>

        <Link to="/" className="customer-mobile-logo">
          ETHIO<span>GLOBAL</span>
        </Link>
      </header>

      {/* Sidebar */}
      <aside
        className={`customer-sidebar ${
          sidebarOpen ? "customer-sidebar-open" : ""
        }`}
      >
        <div className="customer-sidebar-brand">
          <Link to="/">
            ETHIO<span>GLOBAL</span>
          </Link>
          <p>CUSTOMER PORTAL</p>
        </div>

        <div className="customer-sidebar-profile">
          <FaUserCircle />
          <div>
            <h3>My Account</h3>
            <p>Welcome to ETHIOGLOBAL</p>
          </div>
        </div>

        <nav className="customer-sidebar-nav">

          <p className="customer-nav-label">MENU</p>

          <NavLink
            to="/customer-dashboard"
            end
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive ? "customer-nav-link active" : "customer-nav-link"
            }
          >
            <FaThLarge />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/profile"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive ? "customer-nav-link active" : "customer-nav-link"
            }
          >
            <FaUserCircle />
            <span>My Profile</span>
          </NavLink>

          <NavLink
            to="/my-orders"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive ? "customer-nav-link active" : "customer-nav-link"
            }
          >
            <FaShoppingBag />
            <span>My Orders</span>
          </NavLink>

          <NavLink
            to="/track-order"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive ? "customer-nav-link active" : "customer-nav-link"
            }
          >
            <FaMapMarkerAlt />
            <span>Track Order</span>
          </NavLink>

          <p className="customer-nav-label">DISCOVER</p>

          <Link
            to="/shop"
            className="customer-nav-link"
            onClick={closeSidebar}
          >
            <FaStore />
            <span>Continue Shopping</span>
          </Link>

        </nav>

        <div className="customer-sidebar-bottom">
          <Link to="/" onClick={closeSidebar}>
            <FaArrowLeft />
            <span>Back to Website</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="customer-sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* Main Content */}
      <main className="customer-main-content">
        <Outlet />
      </main>

    </div>
  );
}

export default CustomerLayout;
