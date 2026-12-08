import { motion } from "motion/react";
import {
  FileCheck,
  BookOpen,
  ClipboardList,
  Landmark,
  ChartNoAxesCombined,
  Wallet,
} from "lucide-react";
import "../styles/Services.css";

const services = [
  {
    number: "01",
    icon: Wallet,
    title: "Disbursement and Payment Processing",
    description:
      "Processing and reviewing payment requests, invoices, and supporting documents to ensure completeness, accuracy, and proper documentation.",
  },
  {
    number: "02",
    icon: FileCheck,
    title: "Financial Documentation Review",
    description:
      "Evaluating financial documents and supporting records for accuracy, completeness, and compliance with established procedures.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "General Accounting and Bookkeeping",
    description:
      "Recording financial transactions, maintaining accounting records, and assisting with routine accounting activities.",
  },
  {
    number: "04",
    icon: ClipboardList,
    title: "Accounts Payable Management",
    description:
      "Reviewing payment obligations, monitoring outstanding payables, and maintaining accurate payment records.",
  },
  {
    number: "05",
    icon: Landmark,
    title: "Bank Reconciliation",
    description:
      "Reconciling bank transactions and identifying discrepancies between accounting records and bank statements.",
  },
  {
    number: "06",
    icon: ChartNoAxesCombined,
    title: "Financial Reporting and Monitoring",
    description:
      "Preparing financial summaries, expense reports, and supporting schedules for financial monitoring and analysis.",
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
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">HOW I CAN HELP</span>

          <h2>Professional Services</h2>

          <p>
            Practical accounting and financial support focused on accuracy,
            organization, and reliable financial documentation.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>

                  <Icon
                    className="service-icon"
                    size={25}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-bottom-line" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
