import { useEffect, useState } from "react";
import "./banner.css";

function Banner() {
  const images = [
    // require("../../assists/Images/Naresh.jpg"),
    require("../../assists/Images/Naresh.jpg"),
    
  ];

  const [index, setIndex] = useState(0);


  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000); // 3 seconds

    return () => clearInterval(interval);
  }, []);
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <h1>
          Hi, I'm <span>Naresh Sharma</span>
        </h1>

        <h2>MERN Stack Developer</h2>

        <p  className="hero-desc"style={{fontFamily:"fangsong"}}>
          I build modern, high-performance websites and full-stack web
          applications using React, Node.js, MongoDB & Express.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-secondary">Hire Me</a>
          <a
            href="./resume.pdf"
            download
            className="resume-btn"
          >
            Download Resume
          </a>

        </div>
      </div>

      <div className="hero-right">
        <div
          className="profile-circle"
          style={{
            backgroundImage: `url(${images})`
          }}
        ></div>
      </div>
    </section>
  );
}

export default Banner;
