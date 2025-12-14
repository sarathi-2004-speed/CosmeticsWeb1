import { useEffect, useState } from "react";
import Loader from "../components/Loader.jsx";
import api from "../services/api.js";

const AboutPage = () => {
  const [content, setContent] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const { data } = await api.get("about/");
        setContent(data);
      } catch (err) {
        setError("Unable to load about information. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchAbout();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 d-flex justify-content-center">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">

      {/* Header Section */}
      <section className="text-center mb-5">
        <h1 className="display-4 fw-bold text-danger">SS</h1>
        <p className="text-muted fs-5">
          Redefining beauty with purity, elegance, and science-backed skincare
        </p>
      </section>

      {/* Company History */}
      <div className="row g-5 align-items-center mb-5 bg-gradient p-4 rounded-4"
        style={{
          background: "linear-gradient(135deg, #ffe6f2, #fff5fa)",
        }}
      >
        <div className="col-lg-6">
          <h2 className="fw-semibold mb-3 text-danger">Our Story</h2>
          <p className="lead text-muted">{content.companyHistory}</p>
        </div>
        <div className="col-lg-6">
          <img
            src="https://c4.wallpaperflare.com/wallpaper/983/632/45/makeup-fashion-girl-blue-style-wallpaper-preview.jpg"
            alt="Lumiere Cosmetics studio"
            className="img-fluid rounded-4 shadow-lg"
          />
        </div>
      </div>

      {/* Mission and Vision */}
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div
            className="p-4 rounded-4 shadow-sm h-100"
            style={{
              background: "linear-gradient(135deg, #fff0f6, #ffe6f2)",
              border: "1px solid #f8c7d9",
            }}
          >
            <h3 className="fw-semibold mb-3 text-danger">Our Mission</h3>
            <p className="text-muted">{content.mission}</p>
          </div>
        </div>

        <div className="col-md-6">
          <div
            className="p-4 rounded-4 shadow-sm h-100"
            style={{
              background: "linear-gradient(135deg, #ffe6f2, #fff0f6)",
              border: "1px solid #f8c7d9",
            }}
          >
            <h3 className="fw-semibold mb-3 text-danger">Our Vision</h3>
            <p className="text-muted">{content.vision}</p>
          </div>
        </div>
      </div>

      {/* Values */}
      <section className="mb-5">
        <h3 className="fw-semibold mb-4 text-danger">Our Core Values</h3>
        <div className="row g-3">
          {content.values.map((value) => (
            <div key={value} className="col-md-3">
              <div
                className="rounded-4 p-3 h-100 text-center shadow-sm"
                style={{
                  background: "#fff5fa",
                  border: "1px solid #f8c7d9",
                }}
              >
                <p className="fw-semibold text-dark mb-0">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mb-5">
        <h3 className="fw-semibold mb-4 text-danger">Why Choose SS Cosmetic?</h3>
        <div className="row g-4">

          <div className="col-md-4">
            <div
              className="p-4 rounded-4 shadow-sm h-100"
              style={{
                background: "linear-gradient(135deg, #fff0f6, #ffeef7)",
                border: "1px solid #f3b5cc",
              }}
            >
              <h5 className="fw-bold text-danger">Premium Ingredients</h5>
              <p className="text-muted">
                Dermatologist-tested premium ingredients for glowing and safe skincare.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="p-4 rounded-4 shadow-sm h-100"
              style={{
                background: "linear-gradient(135deg, #ffe6f2, #fff0f8)",
                border: "1px solid #f3b5cc",
              }}
            >
              <h5 className="fw-bold text-danger">Cruelty-Free</h5>
              <p className="text-muted">
                Completely ethical manufacturing. Zero animal testing.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="p-4 rounded-4 shadow-sm h-100"
              style={{
                background: "linear-gradient(135deg, #fff0f8, #ffe6f3)",
                border: "1px solid #f3b5cc",
              }}
            >
              <h5 className="fw-bold text-danger">Skin-Friendly</h5>
              <p className="text-muted">
                No parabens, no harsh chemicals. Safe for sensitive skin.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Payment & Delivery Info */}
      <section className="mb-5">
        <h3 className="fw-semibold mb-4 text-danger">Payment & Delivery Information</h3>
        <div className="row g-4">

          <div className="col-md-4">
            <div
              className="p-4 rounded-4 shadow-sm bg-white h-100"
              style={{
                border: "1px solid #f3b5cc",
              }}
            >
              <h6 className="fw-bold text-danger">Payment Options</h6>
              <ul className="text-muted small mb-0">
                <li>UPI • GPay / PhonePe / Paytm</li>
                <li>Debit / Credit Cards</li>
                <li>Cash on Delivery</li>
                <li>Net Banking</li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="p-4 rounded-4 shadow-sm bg-white h-100"
              style={{
                border: "1px solid #f3b5cc",
              }}
            >
              <h6 className="fw-bold text-danger">Fast Delivery</h6>
              <p className="text-muted small mb-0">
                Orders dispatched within 24 hours. Delivery between 2–5 business days.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="p-4 rounded-4 shadow-sm bg-white h-100"
              style={{
                border: "1px solid #f3b5cc",
              }}
            >
              <h6 className="fw-bold text-danger">Easy Returns</h6>
              <p className="text-muted small mb-0">
                7-day return policy on damaged or incorrect items.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Footer Quote */}
      <div className="text-center mt-5">
        <blockquote className="blockquote">
          <p className="fst-italic fs-5 text-danger">
            “Beauty begins the moment you decide to be yourself.”
          </p>
        </blockquote>
      </div>

    </div>
  );
};

export default AboutPage;

