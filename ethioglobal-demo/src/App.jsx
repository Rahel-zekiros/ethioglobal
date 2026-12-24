
import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./Components/home/Home";
import Artisans from "./Components/pages/Artisan";
import Shop from "./Components/pages/Shop";
import About from "./Components/pages/About";
import Contact from "./Components/pages/Contact";
import ProductDetails from "./Components/pages/ProductDetails";

import { CartProvider } from "./Components/context/CartContext";

import Cart from "./Components/pages/Cart";
import Checkout from "./Components/pages/Checkout";
import OrderConfirmation from "./Components/pages/OrderConfirmation";
import MyOrders from "./Components/pages/MyOrders";
import TrackOrder from "./Components/pages/TrackOrder";
import OrderDetails from "./Components/pages/OrderDetails";
import Profile from "./Components/pages/Profile";

import AdminDashboard from "./Components/pages/AdminDashboard";
import ManageOrders from "./Components/pages/ManageOrders";
import ManageProducts from "./Components/pages/ManageProducts";
import AdminLayout from "./Components/pages/AdminLayout";

import ArtisanDashboard from "./Components/pages/ArtisanDashboard";
import ArtisanLayout from "./Components/pages/ArtisanLayout";
import MyProducts from "./Components/pages/MyProducts";
import AddProduct from "./Components/pages/AddProduct";
import ArtisanOrders from "./Components/pages/ArtisanOrders";
import ArtisanEarnings from "./Components/pages/ArtisanEarnings";
import ArtisanProfile from "./Components/pages/ArtisanProfile";

import CustomerLayout from "./Components/pages/CustomerLayout";
import CustomerDashboard from "./Components/pages/CustomerDashboard";
import PaymentReview from "./Components/pages/PaymentReview";
import Payment from "./Components/pages/Payment";
import PaymentDetails from "./Components/pages/PaymentDetails";
function AppContent() {
  const location = useLocation();

  // Hide public Navbar and Footer on dashboard pages
  const isDashboard =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/manage-") ||
    location.pathname.startsWith("/artisan-") ||
    location.pathname.startsWith("/customer-dashboard") ||
    location.pathname === "/profile" ||
    location.pathname === "/my-orders" ||
    location.pathname === "/track-order" ||
    location.pathname.startsWith("/order-details/");

  return (
    <>
      {/* Public Navbar */}
      {!isDashboard && <Navbar />}

      {/* Public pages get space below the fixed Navbar */}
      <main
        className={
          !isDashboard ? "public-page-content" : ""
        }
      >
        <Routes>
          {/* Customer Website */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/artisans" element={<Artisans />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
         <Route path="/payment" element={<Payment />} />
         <Route path="/payment-review" element={<PaymentReview />} />
         <Route path="/payment-details" element={<PaymentDetails />}/>
          {/* Products */}
          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          {/* Shopping */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route
            path="/order-confirmation"
            element={<OrderConfirmation />}
          />

          {/* Customer Dashboard */}
          <Route element={<CustomerLayout />}>
            <Route
              path="/customer-dashboard"
              element={<CustomerDashboard />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/my-orders"
              element={<MyOrders />}
            />

            <Route
              path="/track-order"
              element={<TrackOrder />}
            />

            <Route
              path="/order-details/:orderId"
              element={<OrderDetails />}
            />
          </Route>

          {/* Admin Dashboard */}
          <Route element={<AdminLayout />}>
            <Route
              path="/admin"
              element={<AdminDashboard />}
            />

            <Route
              path="/manage-products"
              element={<ManageProducts />}
            />

            <Route
              path="/manage-orders"
              element={<ManageOrders />}
            />
          </Route>

          {/* Artisan Dashboard */}
          <Route element={<ArtisanLayout />}>
            <Route
              path="/artisan-dashboard"
              element={<ArtisanDashboard />}
            />

            <Route
              path="/artisan-profile"
              element={<ArtisanProfile />}
            />

            <Route
              path="/artisan-products"
              element={<MyProducts />}
            />

            <Route
              path="/artisan-add-product"
              element={<AddProduct />}
            />

            <Route
              path="/artisan-orders"
              element={<ArtisanOrders />}
            />

            <Route
              path="/artisan-earnings"
              element={<ArtisanEarnings />}
            />
          </Route>
        </Routes>
      </main>

      {/* Public Footer */}
      {!isDashboard && <Footer />}
    </>
  );
}


function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
