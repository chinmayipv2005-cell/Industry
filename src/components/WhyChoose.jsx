import React, { useEffect } from "react";
import "../styles/WhyChoose.css";
import chooseImg from "../assets/chooseimg.png";
import { FaShieldAlt, FaAward } from "react-icons/fa";

const WhyChoose = () => {

  /* 🔥 SCROLL FADE ANIMATION */
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach(el => observer.observe(el));
  }, []);

  return (
    <section className="why-section">
      <div className="why-container">

        {/* LEFT SIDE */}
        <div className="why-left fade-up">
          <h5 className="small-title">WHY CHOOSE US</h5>

          <h2>
            100% Client Satisfaction is the <br />
            main object for us
          </h2>

          <h3 className="sub-text">
            Get Fast Response From Us
          </h3>

          <div className="why-item fade-up">
            <FaShieldAlt className="why-icon" />
            <div>
              <h4>Guarantee 100% Quality Assurance</h4>
              <p>
                We ensure strict quality checks and precision manufacturing 
                processes to meet industry standards.
              </p>
            </div>
          </div>

          <div className="why-item fade-up">
            <FaAward className="why-icon" />
            <div>
              <h4>Certified Industry Specialists</h4>
              <p>
                Our experienced team delivers reliable and high-performance 
                casting solutions.
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="why-right fade-up">
          <img src={chooseImg} alt="Why Choose Us" />
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;