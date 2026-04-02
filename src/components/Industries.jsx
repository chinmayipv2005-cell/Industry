import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Industries.css";
import bgImage from "../assets/bannerimg4.png";

import service1 from "../assets/serviceimg1.png";
import service2 from "../assets/serviceimg2.png";
import service3 from "../assets/serviceimg3.png";
import service4 from "../assets/serviceimg4.png";
import service5 from "../assets/serviceimg5.png";
import service6 from "../assets/serviceimg6.png";

const Industries = () => {
  const navigate = useNavigate();
  const sectionRef = useRef();

  /* 🔥 AUTO ANIMATION ON SCROLL */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = document.querySelectorAll(".flip-card");
    cards.forEach(card => observer.observe(card));

  }, []);

  const services = [
  { img: service1, title: "Galvanizing Line Spares" },
  { img: service2, title: "Cement Industry" },
  { img: service3, title: "Rollers & Radiant Tubes" },
  { img: service4, title: "Food Machinery Parts" },
  { img: service5, title: "Petrochemical Industry" },
  { img: service6, title: "Heat Treatment Fixtures" }
];

  return (
    <section
      className="industries-section"
      style={{ backgroundImage: `url(${bgImage})` }}
      ref={sectionRef}
    >
      <div className="overlay"></div>

      <div className="industries-content">
        <h2><b>INDUSTRIES WE SERVE</b></h2>

        <h3>
          SAJJAN serve a host of industries. With our in-house designing unit and
          state-of-the-art manufacturing plant, our products undergo stringent
          quality checks and are recognized in the market for superior quality.
        </h3>

        <div className="card-grid">
          {services.map((service, index) => (
            <div className="flip-card" key={index}>
              <div className="flip-card-inner">

                {/* FRONT */}
                <div className="flip-card-front">
                  <img src={service.img} alt={service.title} />
                  <h4>{service.title}</h4>
                </div>

                {/* BACK */}
                <div className="flip-card-back">
                  <h4>{service.title}</h4>
                  <p>Advanced precision casting solutions for this sector.</p>
                  <button
  className="read-btn"
  onClick={() => navigate("/products", { state: { category: service.title } })}
>
  Read More →
</button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;