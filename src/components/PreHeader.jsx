import React from "react";
import "../styles/PreHeader.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

function PreHeader() {
  return (
    <div className="preheader">
      
      {/* Left Section */}
      <div className="preheader-left">
        <span>Email: info@precisioncasting.com</span>
        <span>Call: 12345667890</span>
      </div>

      {/* Right Section */}
      <div className="preheader-right">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
          <FaFacebookF />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <FaInstagram />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
          <FaLinkedinIn />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
          <FaTwitter />
        </a>
      </div>

    </div>
  );
}

export default PreHeader;