import { useState } from "react";
import "../pages/Certification.css";
import isoBadge from "../assets/cerimg.png"; // use your badge image

function Certification() {
  const [activeTab, setActiveTab] = useState("iso9001");

  const content = {
    iso9001: {
      title: "ISO 9001:2015",
      text: "Our organization is accredited as an ISO 9001:2015 certified company. This certification ensures strict quality management systems in product design, manufacturing, distribution, and customer service."
    },
    iso14001: {
      title: "ISO 14001",
      text: "ISO 14001 certification reflects our commitment to environmental responsibility and sustainable manufacturing practices."
    },
    ohsas: {
      title: "OHSAS 18001",
      text: "OHSAS 18001 ensures occupational health and safety standards are maintained across all operations."
    },
    iso45001: {
      title: "ISO 45001:2018",
      text: "ISO 45001 certification demonstrates our dedication to workplace safety and employee well-being."
    }
  };

  return (
    <section className="cert-section">
      <div className="cert-container">

        <h2 className="cert-title">We are Certified</h2>

        <p className="cert-subtitle">
          Our company functions in conformity to its core principle of providing
          quality solutions to all customers. We are accredited with the following certifications.
        </p>

        {/* TABS */}
        <div className="cert-tabs">
          <button
            className={activeTab === "iso9001" ? "active" : ""}
            onClick={() => setActiveTab("iso9001")}
          >
            ISO 9001:2015
          </button>

          <button
            className={activeTab === "iso14001" ? "active" : ""}
            onClick={() => setActiveTab("iso14001")}
          >
            ISO 14001
          </button>

          <button
            className={activeTab === "ohsas" ? "active" : ""}
            onClick={() => setActiveTab("ohsas")}
          >
            OHSAS 18001
          </button>

          <button
            className={activeTab === "iso45001" ? "active" : ""}
            onClick={() => setActiveTab("iso45001")}
          >
            ISO 45001:2018
          </button>
        </div>

        {/* CONTENT AREA */}
        <div className="cert-content">

          <div className="cert-left">
            <img src={isoBadge} alt="ISO Badge" />
          </div>

          <div className="cert-right">
            <h3>{content[activeTab].title}</h3>
            <p>{content[activeTab].text}</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Certification;