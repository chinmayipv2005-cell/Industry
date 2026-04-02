import { useNavigate } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import scrollUpImg from "../assets/scrollupimg.png";

import "../styles/Footer.css";

const Footer = () => {

  const footerRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        ref={footerRef}
        className={`footer ${visible ? "show-footer" : ""}`}
      >
        <div className="footer-container">

          {/* Column 1 */}
          <div className="footer-col">
            <h2 className="footer-logo">Phactorize</h2>
            <p>
              Lorem ipsum dolor sit amet, condime llentesque magna.
              Dictumst quisque condimentum felis, craslibero hymenaeos suspendisse.
            </p>

            <div className="social-icons">
  <a
    href="https://www.facebook.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <i className="fab fa-facebook-f"></i>
  </a>

  <a
    href="https://twitter.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <i className="fab fa-twitter"></i>
  </a>

  <a
    href="https://www.linkedin.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <i className="fab fa-linkedin-in"></i>
  </a>

  <a
    href="https://www.instagram.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <i className="fab fa-instagram"></i>
  </a>
</div>
          </div>

          {/* Column 2 */}
          <ul>
         {[
                "Galvanizing Line Spares",
                "Cement Industry",
                "Rollers & Radiant Tubes",
                "Food Machinery Parts",
                "Petrochemical Industry",
                "Heat Treatment Fixtures",
           ].map((item) => (
    <li
      key={item}
      onClick={() =>
        navigate("/products", { state: { category: item } })
      }
      style={{ cursor: "pointer" }}
    >
      {item}
    </li>
  ))}
</ul>

          {/* Column 3 */}
          <div className="footer-col">
            <h3>USEFUL LINK</h3>
            <ul>
              <li>About Us</li>
              <li>Latest Project</li>
              <li>Faq</li>
              <li>News</li>
              <li>Site Map</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Column 4 - Glass Form */}
          <div className="footer-col">
            <h3>CONTACT FORM</h3>
            <form className="footer-form">
              <input type="text" placeholder="Full Name" />
              <input type="email" placeholder="Email Address" />
              <textarea placeholder="Message"></textarea>
              <button type="submit">Send Now</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div>📍 728 Dooley Branch, Beckershire, LA 63598-2909</div>
          <div>✉ info@hotmail.com | yourmail@gmail.com</div>
          <div>☎ (364) 106-7572-2587 | (052) 611-5711-1458</div>
        </div>
      </footer>

      {/* Scroll To Top */}
      <button className="scroll-top" onClick={scrollToTop}>
  <img src={scrollUpImg} alt="Scroll to top" />
</button>
    </>
  );
};

export default Footer;