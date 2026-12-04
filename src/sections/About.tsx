import { motion } from "motion/react";
import "../styles/About.css";

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">GET TO KNOW ME</span>

          <h2>
            Making numbers
            <br />
            <span>make sense.</span>
          </h2>
        </motion.div>

        <motion.div
          className="about-description"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p>
            Hello! I'm <strong>Jeza Bilangbilin</strong>, a Certified Public
            Accountant (CPA) with more than two years of professional
            experience.
          </p>

          <p>
            I believe that accounting is more than just working with numbers.
            It's about bringing clarity to financial information, supporting
            better decisions, and helping people understand their finances with
            confidence.
          </p>

          <p>
            My goal is to approach every professional engagement with care,
            attention to detail, and a commitment to delivering reliable
            results.
          </p>

          <a href="#contact" className="text-link">
            Let's connect <span>↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
