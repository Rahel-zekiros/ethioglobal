
import { useState } from "react";
import "./ArtisanDashboard.css";

function ArtisanProfile() {
  const [artisan, setArtisan] = useState(() => {
    const savedArtisan = localStorage.getItem("ethioGlobalArtisan");

    return savedArtisan
      ? JSON.parse(savedArtisan)
      : {
          name: "",
          email: "",
          location: "",
          craftType: "",
          phone: "",
          bio: "",
          image: "",
        };
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setArtisan((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    localStorage.setItem(
      "ethioGlobalArtisan",
      JSON.stringify(artisan)
    );

    window.dispatchEvent(new Event("storage"));

    setMessage("Your artisan profile has been saved successfully!");
  };

  return (
    <main className="artisan-dashboard">
      <div className="artisan-dashboard-container">
        <div className="artisan-dashboard-header">
          <div>
            <p className="eyebrow">ARTISAN WORKSPACE</p>
            <h1>My Profile</h1>
            <p>
              Manage your personal information and tell customers
              about your craftsmanship.
            </p>
          </div>
        </div>

        <section className="artisan-profile-card">
          <div className="artisan-section-heading">
            <h2>My Artisan Profile</h2>
            <p>
              Tell customers about yourself and your craft.
            </p>
          </div>

          {message && (
            <p className="artisan-success-message">
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="artisan-form-grid">
              <div className="artisan-form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={artisan.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="artisan-form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={artisan.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="artisan-form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={artisan.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="artisan-form-group">
                <label>Craft Type</label>
                <input
                  type="text"
                  name="craftType"
                  value={artisan.craftType}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="artisan-form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={artisan.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="artisan-form-group">
                <label>Profile Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={artisan.image}
                  onChange={handleChange}
                />
              </div>

              <div className="artisan-form-group artisan-bio-group">
                <label>About Your Craft</label>
                <textarea
                  name="bio"
                  value={artisan.bio}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>
            </div>

            <button type="submit" className="save-artisan-btn">
              Save Profile
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default ArtisanProfile;
