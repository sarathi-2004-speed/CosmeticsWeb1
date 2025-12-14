import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="text-white py-4 mt-auto"
      style={{
        backgroundColor: "#ff4f7b", // 💖 dark pink
      }}
    >
      <div className="container">
        <div className="row gy-4">
          {/*  Brand Section */}
          <div className="col-md-4 text-center text-md-start">
            <h5 className="fw-bold">SS</h5>
            <p className="small mb-0">
              Premium beauty & skin,hair,nail,makeup,fragrance care products to make your glow shine brighter
              every day ✨
            </p>
          </div>

          {/* 🔗 Quick Links */}
          <div className="col-md-4 text-center">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled mb-0">
              <li>
                <Link to="/" className="text-white text-decoration-none">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-white text-decoration-none">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white text-decoration-none">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/signin" className="text-white text-decoration-none">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-white text-decoration-none">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* ☎️ Contact Info */}
          <div className="col-md-4 text-center text-md-end">
            <h6 className="fw-bold mb-3">Contact Us</h6>
            <p className="mb-1">
              <FaEnvelope className="me-2" />
              Email : sscosmetic@gmail.com
            </p>
            <p className="mb-2">
              <FaPhone className="me-2" />
              +91 9360385348
            </p>

            {/* 🌐 Social Links */}
            <div className="d-flex justify-content-center justify-content-md-end gap-3 mt-2">
              <a href="#" className="text-white fs-5">
                <FaFacebook />
              </a>
              <a href="#" className="text-white fs-5">
                <FaInstagram />
              </a>
              <a href="#" className="text-white fs-5">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-light my-3" />
        <p className="text-center small mb-0">
          © {new Date().getFullYear()} SS CosmeticStore. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
