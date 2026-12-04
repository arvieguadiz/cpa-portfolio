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
          Have a question?
          <br />
          <span>Let's talk.</span>
        </h2>

        <p>
          Whether you'd like to learn more about my professional background or
          discuss a potential opportunity, I'd be happy to hear from you. Feel
          free to reach out and let's start a conversation.
        </p>

        <a
          href="mailto:bilangbilinjeza@gmail.com"
          className="button contact-button"
        >
          Send Me an Email <span>↗</span>
        </a>
      </motion.div>
    </section>
  );
}

export default Contact;
