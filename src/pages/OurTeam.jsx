import "../pages/OurTeam.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

import team1 from "../assets/teamimg1.png";
import team2 from "../assets/teamimg2.png";
import team3 from "../assets/teamimg3.png";
import team4 from "../assets/teamimg4.png";

function OurTeam() {
  return (
    <section className="team-section">
      <div className="team-container">

        {/* HEADING */}
        <h2 className="team-title">
          <b>OUR TEAM</b>
        </h2>

        <h3 className="team-subtitle">
          Meet our dedicated professionals who drive innovation and excellence. <br />
          Our experienced team ensures quality and commitment in every project.
        </h3>

        {/* TEAM CARDS */}
        <div className="team-cards">

          {/* CARD 1 */}
          <div className="team-card">
            <img src={team1} alt="team member" />
            <h4>John Smith</h4>
            <p>Production Manager</p>
            <div className="social-icons">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaInstagram />
            </div>
          </div>

          {/* CARD 2 */}
          <div className="team-card">
            <img src={team2} alt="team member" />
            <h4>Emily Johnson</h4>
            <p>Quality Head</p>
            <div className="social-icons">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaInstagram />
            </div>
          </div>

          {/* CARD 3 */}
          <div className="team-card">
            <img src={team3} alt="team member" />
            <h4>Michael Brown</h4>
            <p>Design Engineer</p>
            <div className="social-icons">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaInstagram />
            </div>
          </div>

          {/* CARD 4 */}
          <div className="team-card">
            <img src={team4} alt="team member" />
            <h4>Sophia Wilson</h4>
            <p>HR Manager</p>
            <div className="social-icons">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaInstagram />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default OurTeam;