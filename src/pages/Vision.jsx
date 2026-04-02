import { useEffect, useRef, useState } from "react";
import "../styles/Vision.css";
import visionImg from "../assets/aboutpageimg4.png";

function Vision() {
  const visionRef = useRef(null);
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

    if (visionRef.current) {
      observer.observe(visionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return(
    <section
      ref={visionRef}
      className={`vision-section ${visible ? "show" : ""}`}
    >
      <div className="vision-container">

        {/* LEFT IMAGE */}
        <div className="vision-left">
          <img src={visionImg} alt="Vision" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="vision-right">
          <h4 className="vision-small-title">OUR VISION</h4>

          <h2 className="vision-main-title">
            To Be Industry Leader In Innovation
          </h2>

          <p className="vision-description">
            We strive to become a globally recognized manufacturing company
            delivering advanced engineering solutions with excellence,
            integrity, and long-term sustainability.
          </p>

          <div className="vision-points">
            <div className="vision-box active">
              <span>👁</span>
              <p>Vision Statement</p>
            </div>

            <div className="vision-box">
              <span>🎯</span>
              <p>Future Goals</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Vision;