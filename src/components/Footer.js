import { FaGlobe, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* About */}
        <div className="footer-section">
          <h2 className="footer-logo">EduPlatform</h2>
          <p>
            Helping students achieve their dream of studying abroad with expert guidance and support.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/enquiry">Enquiry</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: support@eduplatform.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: India</p>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <button className="icon-btn"><FaGlobe /></button>
            <button className="icon-btn"><FaFacebookF /></button>
            <button className="icon-btn"><FaTwitter /></button>
            <button className="icon-btn"><FaInstagram /></button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 EduPlatform. All rights reserved.</p>
      </div>

    </footer>
  );
}