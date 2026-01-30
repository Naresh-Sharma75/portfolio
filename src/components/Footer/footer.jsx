import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Naresh Sharma. All rights reserved.</p>

        <div className="social-links">
          <a href="https://github.com/Naresh-Sharma75" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/naresh-sharma7569" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://wa.me/917569153122" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
