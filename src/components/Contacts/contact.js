import { useState } from "react";
import "./contact.css";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const ref = useScrollAnimation()
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (data.success) {
      alert("Message Sent Successfully ✔");
      setFormData({ name: "", email: "", message: "" });
    } else {
      alert("Failed to send message ❌");
    }
  };


  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <div className="contact-container scroll-fade" ref={ref}>

    
        <div className="contact-info">
          <h3>Get In Touch</h3>

          <a
            href="https://wa.me/917569153122"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
          <span className=" bi bi-whatsapp"></span> WhatsApp
          </a>

          <a
            // href="mailto:sharmanareshji37@gmail.com"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sharmanareshji37@gmail.com"
            className="contact-link"
          >
            <span className="bi bi-envelope"></span> Gmail
          </a>
        </div>

       
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            required
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="contact-btn">Send Message</button>
        </form>
      </div>
    </section>
  );

}

export default Contact;
