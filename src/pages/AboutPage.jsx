

import React, { useEffect, useState, useRef } from "react";
import "../styles/AboutPage.css";

import About from "../components/About";
import Mission from "../pages/Mission"
import Vision from "../pages/Vision";
import OurTeam from "../pages/OurTeam";
import Certification from "../pages/Certification";

import about1 from "../assets/aboutpageimg1.png";
import about2 from "../assets/aboutpageimg2.png";


const slides = [
  {
    image: about1,
    title: "Precision",
    subtitle: "Focus on accuracy and high-quality manufacturing",
  },
  {
    image: about2,
    title: "Quality",
    subtitle: "Commitment to standards, reliability, and consistency",
  },
  
];

const AboutPage = () => {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  const startSlider = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000); // 🔥 Change slide timing here
  };

  const stopSlider = () => {
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startSlider();
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
   
  <>
    {/* Banner Section */}
    <div
      className="aboutpage-banner"
      onMouseEnter={stopSlider}
      onMouseLeave={startSlider}
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`about-slide ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="overlay"></div>

          <div className="about-content">
            <h2 className={index === current ? "text-animate" : ""}>
              {slide.title}
            </h2>
            <h3 className={index === current ? "text-animate-delay" : ""}>
              {slide.subtitle}
            </h3>
          </div>
        </div>
      ))}
    </div>

    {/* About Our Company Section */}
    <About />
    <Mission />
    <Vision />
    <OurTeam />
    <Certification />
  </>
);

};

export default AboutPage;