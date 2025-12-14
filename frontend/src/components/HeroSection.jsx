import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchTerm.trim();
    if (query) {
      navigate(`/products?search=${query}`);
    }
  };

  return (
    <section
      className="py-5 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #fff1f7 0%, #ffe5ec 100%)",
      }}
    >
      <div className="container py-lg-5">
        <div className="row align-items-center g-5">

          {/* LEFT IMAGE */}
          <div className="col-lg-6 text-center">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/025/133/853/small_2x/perfect-skin-care-base-cosmetic-concept-beautiful-asian-young-woman-girl-make-up-face-by-applying-powder-by-touch-sponge-on-faical-looking-at-mirror-at-home-female-look-with-natural-fashion-style-photo.jpg"
              alt="Cosmetic Banner"
              className="img-fluid rounded-4 shadow-lg"
              style={{ borderRadius: "25px", objectFit: "cover" }}
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-lg-6 text-lg-start text-center">

            {/* Tag */}
            <div className="d-inline-flex align-items-center bg-light rounded-pill px-3 py-1 mb-3 shadow-sm">
              <small className="fw-medium me-2 text-danger">New Arrival</small>
              <small className="text-muted">Glow Beyond Ordinary →</small>
            </div>

            {/* Heading */}
            <h1
              className="display-5 fw-bold mb-3"
              style={{
                background: "linear-gradient(to right, #ff6f91, #ff8fab)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Unveil Your Natural Radiance
            </h1>

            {/* Subheading */}
            <h3 className="fw-bold text-danger mb-3" style={{ fontSize: "1.7rem" }}>
              Premium Beauty Essentials
            </h3>

            {/* Paragraphs */}
            <p className="text-muted mb-3" style={{ fontSize: "1.05rem" }}>
              Indulge in our luxury skincare and cosmetic collection crafted to
              illuminate your natural glow.
            </p>

            <p className="text-muted mb-4" style={{ fontSize: "1.05rem" }}>
              From silky serums to hydrating moisturizers, rediscover confident beauty.
            </p>

            {/* BUTTON + SEARCH */}
            <div className="text-lg-start text-center">

              {/* SHOP NOW BUTTON */}
              <button
                className="btn btn-danger btn-lg fw-semibold rounded-pill shadow-sm px-5 mb-4"
                onClick={() => navigate("/products")}
              >
                Shop Now
              </button>

              {/* SEARCH BAR */}
              <form
                className="d-flex gap-2 align-items-center justify-content-lg-start justify-content-center"
                onSubmit={handleSearch}
              >
                <input
                  type="search"
                  className="form-control border-danger-subtle shadow-sm"
                  placeholder="Search beauty products..."
                  style={{
                    borderRadius: "10px",
                    padding: "10px 14px",
                    fontSize: "0.95rem",
                    maxWidth: "300px",
                  }}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

                <button
                  type="submit"
                  className="btn btn-danger fw-semibold px-3 py-2 rounded-pill shadow-sm"
                  style={{ fontSize: "0.9rem" }}
                >
                  Search
                </button>
              </form>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
