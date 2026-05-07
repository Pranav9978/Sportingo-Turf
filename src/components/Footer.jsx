import React from "react";
import "../styles/Footer.css";
import logo from "../assets/images/logo-nav.png";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        {/* Logo + Name */}
        <div className="footer-brand">
          <img src={logo} alt="Sportingo Logo" />
          <h2>Sportingo Turf Large</h2>
        </div>
              <h6>© 2026 Sportingo Turf Large | All Rights Reserved</h6> 
        {/* Contact Info */}
        <div className="footer-contact">
          <p>📍 Kolhapur, Maharashtra</p>
          <p>📞 +91 99988 77766</p>
          <p>📧 sportingoturf@gmail.com</p>
        </div>

      </div>


    </footer>
  );
}

export default Footer;
