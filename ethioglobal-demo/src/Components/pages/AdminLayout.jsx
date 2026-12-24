
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import "./AdminLayout.css";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="admin-layout">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="admin-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}
      >
        <Link
          to="/admin"
          className="admin-brand"
          onClick={closeSidebar}
        >
          ETHIO<span>GLOBAL</span>
          <small>ADMIN PANEL</small>
        </Link>

        <p className="admin-menu-label">MAIN MENU</p>

        
<nav className="admin-side-nav">
  <NavLink
    to="/admin"
    end
    onClick={closeSidebar}
  >
    <span>▦</span> Overview
  </NavLink>

  <NavLink
    to="/manage-products"
    onClick={closeSidebar}
  >
    <span>□</span> Manage Products
  </NavLink>

  <NavLink
    to="/manage-orders"
    onClick={closeSidebar}
  >
    <span>▤</span> Manage Orders
  </NavLink>
</nav>


        <div className="admin-sidebar-bottom">
          <Link to="/" onClick={closeSidebar}>
            ← Back to Website
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">

        {/* Header */}
        <header className="admin-topbar">

          <div className="admin-header-left">

            {/* Mobile Menu Button */}
            <button
              className="admin-menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? "✕" : "☰"}
            </button>

            <div>
              <p>ETHIOGLOBAL MANAGEMENT</p>
              <h2>Admin Workspace</h2>
            </div>

          </div>

          <div className="admin-user">
            <div className="admin-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <small>Marketplace Admin</small>
            </div>
          </div>

        </header>

        {/* Page Content */}
        <section className="admin-content">
          <Outlet />
        </section>

      </div>
    </div>
  );
}

export default AdminLayout;
