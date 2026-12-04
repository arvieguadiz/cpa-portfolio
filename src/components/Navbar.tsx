import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container navbar-container">
        <a href="#home" className="navbar-brand">
          <span className="brand-monogram">JB</span>

          <span className="brand-text">
            JEZA BILANGBILIN
            <small>CERTIFIED PUBLIC ACCOUNTANT</small>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="nav-contact">
            Let's Talk <ArrowUpRight size={16} strokeWidth={1.8} />
          </a>
        </nav>
      </div>
    </motion.header>
  );
}

export default Navbar;
