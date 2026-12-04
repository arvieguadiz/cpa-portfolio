import { motion } from "motion/react";
import "../styles/Services.css";

const services = [
  {
    number: "01",
    title: "Accounting Services",
    description:
      "Accounting support focused on keeping financial information organized, clear, and easier to understand.",
  },
  {
    number: "02",
    title: "Tax Services",
    description:
      "Assistance with tax-related matters, helping individuals and businesses better understand their tax responsibilities.",
  },
  {
    number: "03",
    title: "Bookkeeping",
    description:
      "Organizing and recording financial transactions to help maintain accurate and accessible financial records.",
  },
  {
    number: "04",
    title: "Financial Reporting",
    description:
      "Presenting financial information in a clear and organized way to support better understanding and decision-making.",
  },
];

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="eyebrow">PROFESSIONAL EXPERTISE</span>

          <h2>How I Can Help</h2>

          <p>
            Thoughtful financial support with a focus on clarity, accuracy, and
            attention to detail.
          </p>
        </motion.div>

        <div className="service-grid">
          {services.map((service, index) => (
            <motion.article
              className="service-card"
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <span className="service-number">{service.number}</span>

              <div className="service-arrow">↗</div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-bottom-line" />
            </motion.article>
          ))}
        </div>

        <p className="services-note">
          Service offerings are subject to confirmation. Please get in touch for
          more information.
        </p>
      </div>
    </section>
  );
}

export default Services;
