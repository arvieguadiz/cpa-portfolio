import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import "../styles/Experience.css";

const experiences = [
  {
    number: "01",
    category: "MY PRACTICE AREA",
    title: "Advisory Services",
    organization: "Reyes Tacandong & Co.",
    description:
      "My practice area at Reyes Tacandong & Co. is Advisory Services, where I continue to develop my professional knowledge and experience.",
  },
  {
    number: "02",
    category: "MY CURRENT ASSIGNMENT",
    title: "Accounting Services – Disbursement",
    organization: "International Development Finance Institution",
    description:
      "I handle the processing, monitoring, and management of Technical Assistance (TA) disbursements for an international development finance institution.",
  },
];

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">PROFESSIONAL BACKGROUND</span>

          <h2>Areas of Practice &amp; Experience</h2>

          <p>
            A look into my professional practice area and current assignment.
          </p>
        </motion.div>

        <div className="experience-grid">
          {experiences.map((experience, index) => (
            <motion.article
              className="experience-card"
              key={experience.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <span className="experience-number">{experience.number}</span>

              <ArrowUpRight
                className="experience-arrow"
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <span className="experience-category">{experience.category}</span>

              <h3>{experience.title}</h3>

              <h4>{experience.organization}</h4>

              <p>{experience.description}</p>

              <div className="experience-bottom-line" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
