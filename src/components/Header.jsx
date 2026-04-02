import React, { useState } from "react";
import "../styles/Header.css";
import logo from "../assets/logo.png";

import { FaSearch, FaHeadset, FaIndustry } from "react-icons/fa";
import { Link } from "react-router-dom";
function Header() {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <>
      <header className="header">

        {/* Logo Section */}
        <div className="logo">
  <img src={logo} alt="PrecisionCast Logo" className="logo-img" />
 
</div>

        {/* Navigation */}
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
          <Link to="/operations">Operations</Link>
          <Link to= "/why sajjan">whysajjan</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
          
        </nav>

        {/* Right Section */}
        <div className="header-right">
          
          {/* Search Icon */}
          <FaSearch
            className="search-icon"
            onClick={() => setShowSearch(true)}
          />

          {/* Get Support Button */}
          <header>
      

               {/* Admin Button */}
              <Link to="/admin/login/" style={{ marginLeft: "20px" }}>
              <Link to ="/admin/add"    style={{ marginLeft:"20px"}}>
               Admin
              </Link>
              </Link>
          </header>
        </div>

      </header>

      {/* Search Popup */}
      {showSearch && (
        <div className="search-popup">
          <div className="search-box">
            <input type="text" placeholder="Search here..." />
            <button onClick={() => setShowSearch(false)}>Close</button>
          </div>
        </div>
      )}
    </>
    
  );
}

export default Header;