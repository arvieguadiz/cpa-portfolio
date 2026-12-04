import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="container contact-content"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="eyebrow">LET'S CONNECT</span>

        <h2>
          Let's start
          <br />
          <span>a conversation.</span>
        </h2>

        <p>
          I'm always open to connecting with fellow professionals, exploring
          meaningful opportunities, and building valuable professional
          relationships. If you'd like to get in touch, I'd be happy to hear
          from you.
        </p>

        <a
          href="mailto:bilangbilinjeza@gmail.com"
          className="button contact-button"
        >
          Send Me an Email <ArrowUpRight size={17} strokeWidth={1.8} />
        </a>
      </motion.div>
    </section>
  );
}

export default Contact;
