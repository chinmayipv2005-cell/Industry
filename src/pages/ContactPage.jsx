import { useEffect, useState } from "react";
import "./ContactPage.css";
import { FaBuilding, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

function ContactPage() {

const [formData, setFormData] = useState({
  name: "",
  email: "",
  subject: "",
  phone: "",
  message: ""
});

const [apiContacts, setApiContacts] = useState([]);

// ✅ FIXED API (lowercase)
useEffect(() => {
  fetch("http://localhost:5000/api/contact")
    .then((res) => res.json())
    .then((data) => {
      console.log("API CONTACTS:", data);
      setApiContacts(data);
    })
    .catch((err) => console.log(err));
}, []);

// ✅ MOVED HERE (OUTSIDE handleSubmit)
useEffect(() => {
  const boxes = document.querySelectorAll(".contact-box");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.2 }
  );

  boxes.forEach((box) => observer.observe(box));
}, []);

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = (e) => {
  e.preventDefault();

  fetch("http://localhost:5000/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  })
    .then(res => res.text())
    .then(data => {
      console.log(data);
      alert("Message Sent Successfully");
    })
    .catch(err => console.log(err));
};

return (
  <>
    {/* Banner */}
    <section className="contact-banner">
      <div className="contact-overlay">
        <h1>CONTACT</h1>
      </div>
    </section>

    {/* Contact Section */}
    <section className="contact-info-section">
      <div className="contact-container">

        <div className="contact-box">
          <FaBuilding className="contact-icon" />
          <h3>Our Office</h3>
          <p>
            Plot No. B 80, Five Star MIDC, Kagal,<br />
            Kolhapur - 416236, Maharashtra, India
          </p>
        </div>

        <div className="contact-box">
          <FaEnvelope className="contact-icon" />
          <h3>Email ID</h3>
          <p>response@emkeyfounders.net</p>
        </div>

        <div className="contact-box">
          <FaPhoneAlt className="contact-icon" />
          <h3>Contact No.</h3>
          <p>
            +91 99229 30788 <br />
            +91 85309 96901
          </p>
        </div>
        
        <div className="contact-header">
          <h1>Get In Touch</h1>
          <div className="underline"></div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="form-row">
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name:" 
              required 
            />

            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email:" 
              required 
            />
          </div>

          <div className="form-row">
            <input 
              type="text" 
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject:" 
              required 
            />

            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone:" 
              required 
            />
          </div>

          <textarea 
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message here..." 
            rows="6" 
            required
          ></textarea>

          <button type="submit" className="send-btn">
            Send Message
          </button>

        </form>

      </div>
    </section>
  </>
);
}

export default ContactPage;