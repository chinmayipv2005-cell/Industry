import React from "react";
import "../styles/Hero.css";
import heroImg from "../assets/heroimg.png";

const Hero = () => {
  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>WORK CULTURE</h1>

        <p>
          The strength of our existence is our workforce and SAJJAN group
          puts a huge emphasis on employee training and building a skilled
          manpower force that can deliver quick and informed solutions.
        </p>

        <button className="hero-btn">
          Read More
        </button>
      </div>
    </section>
  );
};

export default Hero;