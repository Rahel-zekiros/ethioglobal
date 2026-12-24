
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGlobe,
  FaCity,
  FaEdit,
  FaSave,
  FaTimes,
  FaShoppingBag,
} from "react-icons/fa";

import "./Profile.css";

function Profile() {
  const savedOrders = JSON.parse(
    localStorage.getItem("ethioGlobalOrders") || "[]"
  );

  const latestOrder = savedOrders[savedOrders.length - 1];

  // Load saved profile or use the latest checkout information
  const [customer, setCustomer] = useState(() => {
    const savedProfile = localStorage.getItem(
      "ethioGlobalCustomerProfile"
    );

    if (savedProfile) {
      return JSON.parse(savedProfile);
    }

    return (
      latestOrder?.customer || {
        fullName: "",
        email: "",
        phone: "",
        country: "",
        city: "",
        address: "",
      }
    );
  });

  const [editMode, setEditMode] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    localStorage.setItem(
      "ethioGlobalCustomerProfile",
      JSON.stringify(customer)
    );

    setEditMode(false);
    setSuccessMessage("Your profile has been updated successfully!");

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  };

  const handleCancel = () => {
    const savedProfile = localStorage.getItem(
      "ethioGlobalCustomerProfile"
    );

    setCustomer(
      savedProfile
        ? JSON.parse(savedProfile)
        : latestOrder?.customer || {
            fullName: "",
            email: "",
            phone: "",
            country: "",
            city: "",
            address: "",
          }
    );

    setEditMode(false);
  };

  const profileFields = [
    {
      name: "fullName",
      label: "Full Name",
      icon: <FaUserCircle />,
      placeholder: "Enter your full name",
    },
    {
      name: "email",
      label: "Email Address",
      icon: <FaEnvelope />,
      placeholder: "Enter your email",
    },
    {
      name: "phone",
      label: "Phone Number",
      icon: <FaPhone />,
      placeholder: "Enter your phone number",
    },
    {
      name: "country",
      label: "Country",
      icon: <FaGlobe />,
      placeholder: "Enter your country",
    },
    {
      name: "city",
      label: "City",
      icon: <FaCity />,
      placeholder: "Enter your city",
    },
    {
      name: "address",
      label: "Shipping Address",
      icon: <FaMapMarkerAlt />,
      placeholder: "Enter your address",
    },
  ];

  return (
    <main className="profile-page">
      <div className="profile-container">

        {/* Page Heading */}
        <section className="profile-heading">
          <div>
            <p className="profile-eyebrow">
              ETHIOGLOBAL / CUSTOMER SPACE
            </p>
            <h1>My Profile</h1>
            <p>
              Manage your personal information and
              shipping details.
            </p>
          </div>

          {!editMode && (
            <button
              className="profile-edit-button"
              onClick={() => setEditMode(true)}
            >
              <FaEdit /> Edit Profile
            </button>
          )}
        </section>

        {/* Success Message */}
        {successMessage && (
          <div className="profile-success-message">
            {successMessage}
          </div>
        )}

        {/* Profile Overview */}
        <section className="profile-overview">
          <div className="profile-avatar">
            {customer.fullName
              ? customer.fullName.charAt(0).toUpperCase()
              : <FaUserCircle />}
          </div>

          <div className="profile-overview-info">
            <span>CUSTOMER ACCOUNT</span>
            <h2>{customer.fullName || "Your Name"}</h2>
            <p>{customer.email || "Your email address"}</p>
          </div>

          <div className="profile-overview-badge">
            <FaUserCircle />
            <span>Customer</span>
          </div>
        </section>

        {/* Profile Information */}
        <section className="profile-content-card">
          <div className="profile-section-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Your personal and contact details.</p>
            </div>
          </div>

          <form onSubmit={handleSave}>
            <div className="profile-information-grid">
              {profileFields.map((field) => (
                <div className="profile-field" key={field.name}>
                  <label htmlFor={field.name}>
                    <span>{field.icon}</span>
                    {field.label}
                  </label>

                  {editMode ? (
                    <input
                      id={field.name}
                      type={
                        field.name === "email"
                          ? "email"
                          : "text"
                      }
                      name={field.name}
                      value={customer[field.name] || ""}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                    />
                  ) : (
                    <div className="profile-field-value">
                      {customer[field.name] || "Not provided"}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {editMode && (
              <div className="profile-form-actions">
                <button type="submit" className="profile-save-button">
                  <FaSave /> Save Changes
                </button>

                <button
                  type="button"
                  className="profile-cancel-button"
                  onClick={handleCancel}
                >
                  <FaTimes /> Cancel
                </button>
              </div>
            )}
          </form>
        </section>

        {/* Account Summary */}
        <section className="profile-account-summary">
          <div>
            <div className="profile-summary-icon">
              <FaShoppingBag />
            </div>
            <div>
              <span>YOUR PURCHASES</span>
              <h3>{savedOrders.length} Total Orders</h3>
            </div>
          </div>

          <Link to="/my-orders">
            View My Orders
          </Link>
        </section>

      </div>
    </main>
  );
}

export default Profile;
