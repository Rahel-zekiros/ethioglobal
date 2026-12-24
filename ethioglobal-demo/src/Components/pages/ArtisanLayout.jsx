
import { useState, useEffect } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  FaUserCircle,
  FaUserEdit,
  FaBoxOpen,
  FaPlusCircle,
  FaClipboardList,
  FaWallet,
} from "react-icons/fa";
import "./ArtisanLayout.css";

function ArtisanLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load artisan profile from localStorage
  const [artisan, setArtisan] = useState(() => {
    return JSON.parse(
      localStorage.getItem("ethioGlobalArtisan") || "{}"
    );
  });

  // Update artisan information when profile is saved
  useEffect(() => {
    const updateArtisan = () => {
      const savedArtisan = JSON.parse(
        localStorage.getItem("ethioGlobalArtisan") || "{}"
      );

      setArtisan(savedArtisan);
    };

    window.addEventListener("storage", updateArtisan);

    return () => {
      window.removeEventListener("storage", updateArtisan);
    };
  }, []);

  // Close sidebar
  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const artisanName =
    artisan.name?.trim() || "Artisan Account";

  const artisanInitial = artisanName.charAt(0).toUpperCase();

  return (
    <div className="artisan-layout">

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="artisan-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`artisan-sidebar ${
          sidebarOpen ? "artisan-sidebar-open" : ""
        }`}
      >
        {/* Brand */}
        <Link
          to="/artisan-dashboard"
          className="artisan-brand"
          onClick={closeSidebar}
        >
          ETHIO<span>GLOBAL</span>
          <small>ARTISAN STUDIO</small>
        </Link>

        {/* Artisan Profile Information */}
        <div className="artisan-sidebar-profile">
          <div className="artisan-sidebar-avatar">
            {artisan.image ? (
              <img src={artisan.image} alt={artisanName} />
            ) : (
              artisanInitial
            )}
          </div>

          <div>
            <strong>{artisanName}</strong>
            <small>Seller Workspace</small>
          </div>
        </div>

        <p className="artisan-menu-label">
          MY WORKSPACE
        </p>

        {/* Sidebar Navigation */}
        <nav className="artisan-side-nav">

          <NavLink
            to="/artisan-dashboard"
            end
            onClick={closeSidebar}
          >
            <FaUserCircle />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/artisan-profile"
            onClick={closeSidebar}
          >
            <FaUserEdit />
            <span>My Profile</span>
          </NavLink>

          <NavLink
            to="/artisan-products"
            onClick={closeSidebar}
          >
            <FaBoxOpen />
            <span>My Products</span>
          </NavLink>

          <NavLink
            to="/artisan-add-product"
            onClick={closeSidebar}
          >
            <FaPlusCircle />
            <span>Add New Product</span>
          </NavLink>

          <NavLink
            to="/artisan-orders"
            onClick={closeSidebar}
          >
            <FaClipboardList />
            <span>My Orders</span>
          </NavLink>

          <NavLink
            to="/artisan-earnings"
            onClick={closeSidebar}
          >
            <FaWallet />
            <span>My Earnings</span>
          </NavLink>

        </nav>

        {/* Back to Website */}
        <div className="artisan-sidebar-bottom">
          <Link to="/" onClick={closeSidebar}>
            ← Back to Website
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="artisan-main">

        {/* Header */}
        <header className="artisan-topbar">

          <div className="artisan-header-left">

            {/* Mobile Menu Button */}
            <button
              className="artisan-menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? "✕" : "☰"}
            </button>

            <div>
              <p>ETHIOGLOBAL SELLER SPACE</p>
              <h2>My Artisan Workspace</h2>
            </div>

          </div>

          {/* Header Artisan Information */}
          <div className="artisan-header-user">

            <div className="artisan-header-avatar">
              {artisan.image ? (
                <img src={artisan.image} alt={artisanName} />
              ) : (
                artisanInitial
              )}
            </div>

            <div>
              <strong>{artisanName}</strong>
              <small>Seller Account</small>
            </div>

          </div>

        </header>

        {/* Page Content */}
        <main className="artisan-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default ArtisanLayout;
