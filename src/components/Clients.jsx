

// import mahindra from "../assets/clientimg1.png";
// import essar from "../assets/clientimg2.png";
// import ksb from "../assets/clientimg3.png";
// import siemens from "../assets/clientimg4.png";
// import zf from "../assets/clientimg5.png";
// import sail from "../assets/clientimg6.png";

import React, { useEffect, useRef, useState } from "react";
import "../styles/Clients.css";
import mahindra from "../assets/clientimg1.png";
import essar from "../assets/clientimg2.png";
import ksb from "../assets/clientimg3.png";
import siemens from "../assets/clientimg4.png";
import zf from "../assets/clientimg5.png";
import sail from "../assets/clientimg6.png";

const Clients = () => {
  const sectionRef = useRef(null);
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`clients-section ${visible ? "show" : ""}`}
    >
      <div className="clients-container">
        <div className="clients-left">
          <h2>Our Clients</h2>
          <p>
            We consider our client's growth as ours and believe in
            working together towards quality and progress.
          </p>
        </div>

        <div className="clients-logos">
          <img src={mahindra} alt="Mahindra" />
          <img src={essar} alt="Essar Steel" />
          <img src={ksb} alt="KSB" />
          <img src={siemens} alt="Siemens" />
          <img src={zf} alt="ZF" />
          <img src={sail} alt="SAIL" />
        </div>
      </div>
    </section>
  );
};

export default Clients;