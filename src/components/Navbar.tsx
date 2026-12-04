import { useState } from "react";
import { motion } from "motion/react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container navbar-container">
        <a href="#home" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-monogram">JB</span>
          <span className="brand-text">
            JEZA BILANGBILIN
            <small>CERTIFIED PUBLIC ACCOUNTANT</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
          <a href="#contact" onClick={closeMenu} className="nav-contact">
            Let's Talk <span>↗</span>
          </a>
        </nav>
      </div>
    </motion.header>
  );
}

export default Navbar;
