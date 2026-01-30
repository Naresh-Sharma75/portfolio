import React, { useState, useEffect } from "react";
import "./header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100; // adjust offset

      const sections = ["home", "about", "projects", "contact"];
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            setActive(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="logo">Naresh<span>Dev</span></div>

      <nav className={menuOpen ? "nav open" : "nav"}>
        <a href="#home" className={active === "home" ? "active" : ""} onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#about" className={active === "about" ? "active" : ""} onClick={() => setMenuOpen(false)}>About</a>
        <a href="#projects" className={active === "projects" ? "active" : ""} onClick={() => setMenuOpen(false)}>Projects</a>
        <a href="#contact" className={active === "contact" ? "active" : ""} onClick={() => setMenuOpen(false)}>Contact</a>
        
      </nav>

      <div 
        className={menuOpen ? "menu-btn open" : "menu-btn"} 
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <div></div>
        <div></div>
        <div></div>
      </div>
    </header>
  );
}

export default Header;
