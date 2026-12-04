
import { useState } from "react";
import "./BecomeMember.css";

const API_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:5000/api";

function BecomeMember() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (feedback.message) {
      setFeedback({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      const response = await fetch(`${API_URL}/membership`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "We couldn't submit your application."
        );
      }

      setFeedback({
        type: "success",
        message:
          "Thank you! Your application has been received. Our church team will be happy to connect with you.",
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page become-member-page">
      <section className="membership-hero">
        <div className="membership-hero-content">
          <p className="eyebrow">YOUR NEXT STEP STARTS HERE</p>

          <h1>
            Become Part of
            <span> Our Church Family</span>
          </h1>

          <p className="membership-hero-text">
            We believe that faith grows stronger in community.
            We would love to welcome you, get to know you, and
            walk alongside you in your journey with Christ.
          </p>

          <a href="#membership-form" className="membership-hero-link">
            Get Connected
            <span aria-hidden="true"> →</span>
          </a>
        </div>

        <div className="membership-hero-decoration">
          <span className="membership-decoration-circle"></span>
          <div className="membership-verse">
            <span className="membership-verse-mark">“</span>
            <p>For we are members of one body.</p>
            <small>Romans 12:5</small>
          </div>
        </div>
      </section>

      <section className="membership-section">
        <div className="membership-intro">
          <p className="eyebrow">LET'S GET TO KNOW YOU</p>
          <h2>Start Your Membership Journey</h2>
          <p>
            Taking the first step is simple. Share a few details
            below and our church team will be happy to connect
            with you.
          </p>
        </div>

        <div className="membership-layout">
          <div className="membership-side">
            <div className="membership-side-icon">✦</div>
            <h3>There is a place for you here.</h3>
            <p>
              Whether you are new to the faith, relocating, or
              simply looking for a church family, you are welcome
              among us.
            </p>

            <div className="membership-side-divider"></div>

            <p className="membership-side-note">
              New Covenant Church UAE
            </p>
            <span>Making Disciples of All Nations</span>
          </div>

          <form
            className="membership-form"
            id="membership-form"
            onSubmit={handleSubmit}
          >
            <div className="membership-form-heading">
              <h3>Tell Us About Yourself</h3>
              <p>Fields marked with * are required.</p>
            </div>

            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                maxLength={150}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                autoComplete="tel"
                maxLength={30}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                autoComplete="email"
                maxLength={255}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">A Little About You</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Share anything you would like us to know (optional)"
                rows="5"
              />
            </div>

            {feedback.message && (
              <p
                className={`membership-feedback ${feedback.type}`}
                role="status"
                aria-live="polite"
              >
                {feedback.message}
              </p>
            )}

            <div className="membership-buttons">
              <button
                type="submit"
                className="membership-whatsapp"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit Application"}
                {!submitting && (
                  <span aria-hidden="true"> →</span>
                )}
              </button>
            </div>

            <p className="form-note">
              Your application will be securely submitted to New
              Covenant Church UAE. Our team will review your
              details and get in touch with you.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default BecomeMember;
