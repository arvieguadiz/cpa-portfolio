import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import "../styles/About.css";

const credentials = [
  {
    title: "Certified Public Accountant",
    detail: "Licensed in 2023",
  },
  {
    title: "Bachelor of Science in Accountancy",
    detail: "St. Anthony's College · 2018",
  },
  {
    title: "Civil Service Professional",
    detail: "Professional Eligibility",
  },
];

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
            A foundation built
            <br />
            <span>on knowledge.</span>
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
            I am Jeza Bilangbilin, a Certified Public Accountant with more than
            two years of professional experience. My background in accounting
            and my practice area in Advisory Services have helped me develop a
            strong appreciation for accuracy, accountability, and thoughtful
            financial analysis.
          </p>

          <p>
            Through my professional experience, including my current assignment
            involving Technical Assistance disbursements for an international
            development finance institution, I continue to strengthen my
            understanding of financial processes and professional
            responsibilities.
          </p>

          <div className="about-credentials">
            <h3>Education &amp; Credentials</h3>

            {credentials.map((credential, index) => (
              <motion.div
                className="credential-item"
                key={credential.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <span className="credential-marker" />

                <div>
                  <h4>{credential.title}</h4>
                  <p>{credential.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <a href="#contact" className="text-link">
            Let's connect <ArrowUpRight size={16} strokeWidth={1.8} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
