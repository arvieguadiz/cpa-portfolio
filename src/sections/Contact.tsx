import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { motion } from "motion/react";
import "../styles/Contact.css";

function Contact() {
  const [copied, setCopied] = useState(false);

  const email = "bilangbilinjeza@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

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
          Whether you need accounting and financial support or would simply like
          to discuss a professional opportunity, I'm happy to connect. Feel free
          to reach out so we can explore how my experience and services may
          support your needs.
        </p>

        <div className="contact-actions">
          <a href={`mailto:${email}`} className="button contact-button">
            Send Me an Email <ArrowUpRight size={17} strokeWidth={1.8} />
          </a>

          <button
            type="button"
            className="contact-email-copy"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
          >
            <span>{email}</span>

            {copied ? (
              <Check size={16} strokeWidth={2} />
            ) : (
              <Copy size={16} strokeWidth={1.8} />
            )}
          </button>

          <span className="contact-copy-feedback" aria-live="polite">
            {copied ? "Email copied!" : ""}
          </span>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;
