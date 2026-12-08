import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import "../styles/Experience.css";

const experiences = [
  {
    number: "01",
    category: "CURRENT POSITION",
    title: "Senior Associate – Advisory Services",
    organization: "Reyes Tacandong & Co.",
    description:
      "I work as a Senior Associate under the Advisory Services practice area at Reyes Tacandong & Co., contributing to financial and accounting-related engagements while continuing to develop my professional expertise.",
  },
  {
    number: "02",
    category: "CURRENT ASSIGNMENT",
    title: "Technical Assistance (TA) Disbursements",
    organization: "International Development Finance Institution",
    description:
      "In my current assignment, I handle the processing, review, and monitoring of Technical Assistance (TA) disbursements, ensuring that payment requests and supporting financial documents are complete, accurate, and properly documented.",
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

          <h2>Professional Experience</h2>

          <p>An overview of my current professional role and assignment.</p>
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
