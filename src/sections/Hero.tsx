import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import jezaPhoto from "../assets/jeza-profile.webp";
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
            Driven by
            <br />
            <span>purpose and precision.</span>
          </h1>

          <p className="hero-description">
            Hi, I'm Jeza Bilangbilin, a Certified Public Accountant and Senior
            Associate under the Advisory Services practice area at Reyes
            Tacandong &amp; Co. My professional experience includes accounting
            operations, payment processing, financial documentation, and
            financial monitoring. I bring accuracy, integrity, and attention to
            detail to every engagement.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="button button-primary">
              Get in Touch <ArrowUpRight size={17} strokeWidth={1.8} />
            </a>

            <a href="#about" className="text-button">
              Discover My Story <ArrowRight size={17} strokeWidth={1.8} />
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            SENIOR ASSOCIATE · ADVISORY SERVICES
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
            <img
              src={jezaPhoto}
              alt="Jeza Bilangbilin, Certified Public Accountant and Senior Associate"
              className="portrait-image"
            />
          </div>

          <div className="portrait-label">
            <span>JEZA BILANGBILIN</span>
            <small>CPA · SENIOR ASSOCIATE</small>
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
