import { ArrowUp } from "lucide-react";
import "../styles/Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span className="footer-monogram">JB</span>
            <span className="footer-brand-text">
              JEZA BILANGBILIN
              <small>CERTIFIED PUBLIC ACCOUNTANT</small>
            </span>
          </a>

          <p>
            Providing reliable accounting and financial support through
            accuracy, organization, and professional care.
          </p>
        </div>

        <div className="footer-links">
          <h3>QUICK LINKS</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>GET IN TOUCH</h3>
          <a href="mailto:bilangbilinjeza@gmail.com">
            bilangbilinjeza@gmail.com
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>© {currentYear} Jeza Bilangbilin. All rights reserved.</p>
          <a href="#home" className="back-to-top">
            BACK TO TOP <ArrowUp size={14} strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
