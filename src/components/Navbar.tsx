import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import "../styles/Navbar.css";

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sections = ["home", "about", "experience", "services", "contact"];

    const handleScroll = () => {
      const threshold = window.innerHeight * 0.35;

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (isAtBottom) {
        setActiveSection("contact");
        return;
      }

      let currentSection = "home";

      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);

        if (section && section.getBoundingClientRect().top <= threshold) {
          currentSection = sectionId;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* READING PROGRESS INDICATOR */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="container navbar-container">
        <div className="navbar-brand-group">
          <a href="#home" className="navbar-brand">
            <span className="brand-monogram">JB</span>

            <span className="brand-text">
              JEZA BILANGBILIN
              <small>CERTIFIED PUBLIC ACCOUNTANT</small>
            </span>
          </a>

          <a href="#contact" className="nav-contact-mobile">
            Let's Talk <ArrowUpRight size={15} strokeWidth={1.8} />
          </a>
        </div>

        <nav className="nav-links">
          <a
            href="#home"
            className={activeSection === "home" ? "active" : ""}
            aria-current={activeSection === "home" ? "location" : undefined}
          >
            Home
          </a>

          <a
            href="#about"
            className={activeSection === "about" ? "active" : ""}
            aria-current={activeSection === "about" ? "location" : undefined}
          >
            About
          </a>

          <a
            href="#experience"
            className={activeSection === "experience" ? "active" : ""}
            aria-current={
              activeSection === "experience" ? "location" : undefined
            }
          >
            Experience
          </a>

          <a
            href="#services"
            className={activeSection === "services" ? "active" : ""}
            aria-current={activeSection === "services" ? "location" : undefined}
          >
            Services
          </a>

          <a
            href="#contact"
            className={`nav-contact ${
              activeSection === "contact" ? "active" : ""
            }`}
            aria-current={activeSection === "contact" ? "location" : undefined}
          >
            Let's Talk <ArrowUpRight size={16} strokeWidth={1.8} />
          </a>
        </nav>
      </div>
    </motion.header>
  );
}

export default Navbar;
