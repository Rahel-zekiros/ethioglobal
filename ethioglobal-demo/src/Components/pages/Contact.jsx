
import { useState } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobeAfrica,
  FaArrowRight,
  FaPaperPlane,
  FaHandshake,
  FaPalette,
  FaShoppingBag,
} from "react-icons/fa";

import "./Contact.css";

function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Demo form submission
    setIsSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <main className="contact-page">

      {/* Contact Hero */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            LET'S START A CONVERSATION
          </span>

          <h1>
            Every Great Connection
            <span> Starts With a Hello.</span>
          </h1>

          <p>
            Whether you're a customer, artisan, or business partner,
            we'd love to hear from you. Let's bring Ethiopian
            craftsmanship closer to the world.
          </p>

          <a href="#contact-details" className="contact-hero-button">
            Get In Touch <FaArrowRight />
          </a>
        </div>

        <div className="contact-hero-decoration">
          <div className="contact-decoration-circle">
            <FaGlobeAfrica />
          </div>
          <span>ETHIOGLOBAL</span>
          <p>Connecting Culture. Creating Opportunities.</p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="contact-content" id="contact-details">

        <div className="contact-info">
          <span className="contact-section-label">
            CONTACT INFORMATION
          </span>

          <h2>Let's Make Something Meaningful Together.</h2>

          <p className="contact-info-description">
            Have questions about our handmade collections,
            artisan stories, or global marketplace?
            Our team would love to hear from you.
          </p>

          <div className="contact-info-list">

            <a
              href="mailto:hello@ethioglobal.com"
              className="contact-info-card"
            >
              <div className="contact-icon">
                <FaEnvelope />
              </div>

              <div>
                <span>EMAIL US</span>
                <h3>hello@ethioglobal.com</h3>
                <p>Send us your questions and inquiries.</p>
              </div>

              <FaArrowRight className="contact-card-arrow" />
            </a>

            <div className="contact-info-card">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <span>OUR LOCATION</span>
                <h3>Ethiopia</h3>
                <p>Rooted in Ethiopia, reaching the world.</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">
                <FaGlobeAfrica />
              </div>

              <div>
                <span>OUR MISSION</span>
                <h3>Connecting Artisans Worldwide</h3>
                <p>Sharing Ethiopian craftsmanship with global buyers.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <span className="contact-section-label">
              SEND AN INQUIRY
            </span>

            <h2>We'd Love to Hear From You.</h2>

            <p>
              Fill in the form below and tell us how we can help.
            </p>
          </div>

          {isSubmitted && (
            <div className="contact-success-message" role="status">
              Thank you for reaching out! Your demo message
              has been submitted successfully.
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="What is your message about?"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                placeholder="Write your message here..."
                rows="6"
                required
              />
            </div>

            <button type="submit" className="contact-submit-button">
              Send Message <FaPaperPlane />
            </button>

            <p className="contact-form-note">
              This is a frontend demo. Messages are not sent to a
              backend or email service yet.
            </p>

          </form>
        </div>

      </section>

      {/* Who Can Contact Us */}
      <section className="contact-audience">
        <div className="contact-audience-heading">
          <span className="contact-section-label">LET'S COLLABORATE</span>
          <h2>Who Can Connect With Us?</h2>
          <p>
            ETHIOGLOBAL welcomes everyone who believes in
            authentic craftsmanship and meaningful connections.
          </p>
        </div>

        <div className="contact-audience-grid">

          <div className="contact-audience-card">
            <FaShoppingBag />
            <h3>Global Buyers</h3>
            <p>
              Discover authentic Ethiopian products and
              ask us about our collections.
            </p>
          </div>

          <div className="contact-audience-card">
            <FaPalette />
            <h3>Local Artisans</h3>
            <p>
              Join our marketplace and introduce your
              craftsmanship to the world.
            </p>
          </div>

          <div className="contact-audience-card">
            <FaHandshake />
            <h3>Business Partners</h3>
            <p>
              Explore opportunities to collaborate and
              support Ethiopian artisans.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Contact;
