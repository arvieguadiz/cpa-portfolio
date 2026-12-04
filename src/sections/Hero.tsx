import { motion } from "motion/react";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-decoration" />

      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="eyebrow">
            <span className="gold-line" />
            TRUST · CLARITY · PROFESSIONALISM
          </span>

          <h1>
            Making finances
            <br />
            <span>easier to understand.</span>
          </h1>

          <p className="hero-description">
            Hi, I'm Jeza Bilangbilin, a Certified Public Accountant. With more
            than two years of professional experience, I'm committed to bringing
            clarity, care, and confidence to every financial engagement.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="button button-primary">
              Get in Touch <span>↗</span>
            </a>

            <a href="#about" className="text-button">
              Discover My Story <span>→</span>
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            YOUR ACCOUNTING PROFESSIONAL
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="portrait-decoration" />

          <div className="portrait-card">
            <div className="portrait-placeholder">
              <span className="portrait-monogram">JB</span>
              <span className="portrait-caption">PROFESSIONAL PORTRAIT</span>
              <span className="portrait-instruction">
                Jeza's photo will go here
              </span>
            </div>
          </div>

          <div className="portrait-label">
            <span>JEZA BILANGBILIN</span>
            <small>CERTIFIED PUBLIC ACCOUNTANT</small>
          </div>
        </motion.div>
      </div>

      <div className="hero-footer container">
        <span>PERSONAL PROFESSIONAL PORTFOLIO</span>
        <span>PHILIPPINES · 2026</span>
      </div>
    </section>
  );
}

export default Hero;
