import React, { useState, useEffect } from "react";
import "../styles/Banner.css";

import banner4 from "../assets/bannerimg4.png";

function Banner() {
  const slides = [
    
    {
      image: banner4,
      text: "Serving Automotive & Industrial Sectors"
    }
    
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(slider);
  }, []);

  return (
    <div className="banner">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={index === current ? "slide active" : "slide"}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="overlay"></div>

          <div className="banner-content">
            <h1>{slide.text}</h1>

            <div className="banner-buttons">
              <button className="btn-primary">Get Service</button>
              <button className="btn-secondary">Contact Us</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Banner;