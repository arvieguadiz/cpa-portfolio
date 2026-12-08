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
            I am Jeza Bilangbilin, a Certified Public Accountant and Senior
            Associate under the Advisory Services practice area at Reyes
            Tacandong &amp; Co. My professional background has given me
            experience in accounting operations, financial documentation,
            payment processing, and financial monitoring.
          </p>

          <p>
            In my current assignment with an international development finance
            institution, I handle Technical Assistance (TA) disbursements,
            contributing to the review and processing of payment requests and
            supporting financial documents. These responsibilities have
            strengthened my attention to detail and commitment to accuracy,
            accountability, and established financial procedures.
          </p>

          <p>
            I also offer accounting and financial support in areas such as
            bookkeeping, accounts payable management, bank reconciliation, and
            financial reporting, helping clients maintain organized and reliable
            financial records.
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
