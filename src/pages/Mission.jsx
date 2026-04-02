import React from "react";
import "./Mission.css";
import missionImg from "../assets/aboutpageimg3.png"; // put your image in assets

const Mission = () => {
  return (
    <section className="mission-section">
      <div className="mission-container">
        
        {/* LEFT SIDE */}
        <div className="mission-left">
          <h5 className="small-title">OUR MISSION</h5>
          <h2 className="main-title">
            Produce Quality Products
          </h2>

          <p className="mission-text">
            To become the most preferred brand for customers across
             Europe, USA and other target countries.
          </p>

          <div className="mission-tabs">
            <div className="tab active">
              <span>📌</span>
              <div>
                <h4>Mission</h4>
                <p>Statement</p>
              </div>
            </div>

            
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="mission-right">
          <img src={missionImg} alt="Mission" />
          
        </div>

      </div>
    </section>
  );
};

export default Mission;