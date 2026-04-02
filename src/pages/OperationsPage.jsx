import React, { useEffect, useState } from "react";
import "./OperationsPage.css";

import banner from "../assets/operationimg.png";
import op1 from "../assets/operationcardimg1.png";
import op2 from "../assets/operationcardimg2.png";
import op3 from "../assets/operationcardimg3.png";
import op4 from "../assets/operationcardimg4.png";

const OperationsPage = () => {

  /* ===== Counter Animation ===== */
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === 25) clearInterval(interval);
    }, 60);
  }, []);

  /* ===== Fade In On Scroll ===== */
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );
    sections.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="operations-page">

      {/* ===== Banner ===== */}
      <div className="operations-banner">
        <img src={banner} alt="Operations Banner" />
        <div className="banner-overlay">
          <h1>Our Operations</h1>
        </div>
      </div>

      {/* ===== Counters ===== */}
      <div className="counter-section">
        <div className="counter-box">
          <h2>{count}+</h2>
          <p>Years Experience</p>
        </div>
        <div className="counter-box">
          <h2>{count * 10}+</h2>
          <p>Projects Completed</p>
        </div>
        <div className="counter-box">
          <h2>{count * 5}+</h2>
          <p>Global Clients</p>
        </div>
        <div className="counter-box">
          <h2>{count * 2}+</h2>
          <p>Advanced Machines</p>
        </div>
      </div>

      {/* ===== Operation Cards ===== */}
      <div className="cards-section">

        <div className="operation-card fade-in">
          <img src={op1} alt="Engineering" />
          <div className="card-content">
            <h2>Engineering</h2>
            <h3>
              The approach to manufacturing products at SAJJAN, be it is a casting
              for an existing part that requires cost saving or those that have
              difficulty to meet specification or even a part that is made for the
              first time is always from the ground to up. The major criterion of
              manufacturing is selecting the right alloy and correct design.
              SAJJAN uses casting flow simulation method to analyze the casting process.
            </h3>
          </div>
        </div>

        <div className="operation-card fade-in">
          <img src={op2} alt="Prototyping" />
          <div className="card-content">
            <h2>Prototyping and Pattern Shop</h2>
            <h3>
              SAJJAN produces prototype castings using patterns that are made
              directly from the 3D design data using the appropriate alloy for
              client’s application and testing needs. Short production time enables
              customers to test revised or new pieces before actual production.
            </h3>
          </div>
        </div>

        <div className="operation-card fade-in">
          <img src={op3} alt="Manufacturing" />
          <div className="card-content">
            <h2>Manufacturing</h2>
            <h3>
              At Sajjan Precision Castings, we specialize in delivering high-quality
              precision components through advanced casting technologies and stringent
              quality control processes following international standards.
            </h3>
          </div>
        </div>

        <div className="operation-card fade-in">
          <img src={op4} alt="Machining" />
          <div className="card-content">
            <h2>Machining</h2>
            <h3>
              SAJJAN offers significant in-house machining and finishing services.
              Castings are machined as per customer specifications on conventional
              machines as well as CNC vertical and horizontal machining centres.
            </h3>
          </div>
        </div>

      </div>

    </div>
  );
};

export default OperationsPage;