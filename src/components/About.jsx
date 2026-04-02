import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/About.css";



import about1 from "../assets/aboutimg1.png";
import about2 from "../assets/aboutimg2.png";
import { FaCheckCircle } from "react-icons/fa";

function About() {
  const aboutRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    
   
  <>
    <section
      ref={aboutRef}
      className={`about-section ${visible ? "fade-in" : ""}`}
    >
      <div className="about-container">

        {/* LEFT SIDE */}
        <div className="about-left">
          <h3 className="about-small-title">About Our Company</h3>

          <h2 className="about-main-title">
            The industry helps new businesses grow and develop successfully.
          </h2>

          <p className="about-description">
            We deliver innovative casting solutions with precision engineering,
            advanced manufacturing processes, and reliable industrial expertise.
          </p>

          <div className="about-bullets">
            <div><FaCheckCircle className="icon" /> Precision Engineering</div>
            <div><FaCheckCircle className="icon" /> Advanced Manufacturing</div>
            <div><FaCheckCircle className="icon" /> Quality Assurance</div>
            <div><FaCheckCircle className="icon" /> Skilled Workforce</div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-right">
          <div className="about-card">
            <img src={about1} alt="commitment" />
            <h4>OUR COMMITMENT</h4>
            <Link to="/about">
              <button className="about-btn">Read More</button>
            </Link>
          </div>

          <div className="about-card">
            <img src={about2} alt="history" />
            <h4>OUR HISTORY</h4>
            <Link to="/about">
              <button className="about-btn">Read More</button>
            </Link>
          </div>
        </div>

      </div>
    </section>

    
  </>
);
    
  
}

export default About;