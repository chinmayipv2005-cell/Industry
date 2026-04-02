import React from "react";
import "../pages/WhySajjan.css";
import whysajjanimg from "../assets/whysajjanimg.png";
import { FaCheck } from "react-icons/fa";

const features = [
  "Premium quality product which is available in a single inclusive competitive price worldwide.",
  "Advanced casting technology ensuring durability and precision engineering.",
  "Experienced technical team delivering customized industrial solutions.",
  "Strict quality inspection at every stage of manufacturing.",
  "On-time delivery commitment with global export capability.",
  "Long-lasting heat and corrosion resistant alloy solutions."
];

const WhySajjan = () => {
  return (
    <section className="why-section">
      <div className="why-container">

        {/* LEFT CONTENT */}
        <div className="why-left">
          <h2 className="why-title">
            WhySajjan
          </h2>

          <p className="why-description">
            The name SAJJAN is synonymous with quality castings in the market.
            Some of the factors that have consistently fueled our growth and
            made us the most preferred business partner are:
          </p>

          <div className="why-grid">
            {features.map((text, index) => (
              <div key={index} className="why-card">
                <div className="check-icon">
                  <FaCheck />
                </div>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="why-right">
          <img src={whysajjanimg} alt="WhySajjan" />
        </div>

      </div>
    </section>
  );
};

export default WhySajjan;