
import { motion } from "motion/react";
import "../styles/Contact.css";

const contactLinks = [
  {
    name: "GMAIL",
    detail: "Let's talk",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=baturayguleerr1@gmail.com"
  },
  {
    name: "INSTAGRAM",
    detail: "Visual updates",
    href: "https://www.instagram.com/theotherhourss/",
  },
  {
    name: "LINKEDIN",
    detail: "Professional network",
    href: "https://www.linkedin.com/in/baturay-guler/",
  },
  {
    name: "GITHUB",
    detail: "Code & experiments",
    href: "https://github.com/Baturay-Arda",
  },
  {
    name: "TIKTOK",
    detail: "Behind the scenes",
    href: "https://www.tiktok.com/@the.other.hours5",
  },
  {
    name: "PINTEREST",
    detail: "Visual inspiration",
    href: "https://tr.pinterest.com/baturayy1/",
  },
];

export default function Contact({ onClose }) {
  return (
    <motion.div
      className="contact-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.section
        className="contact-panel"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
            className="contact-close"
            onClick={onClose}
            aria-label="Close contact"
            >
            x
        </button>

        <div className="contact-content">
          <div className="contact-heading">
            <span className="contact-eyebrow">
              THE OTHER HOURS / GET IN TOUCH
            </span>

            <h2>
              HAVE SOMETHING
              <br />
              IN <span>MIND?</span>
            </h2>

            <p>
              Ideas, collaborations or just a hello.
              <br />
              My inbox is always open.
            </p>
          </div>

          <div className="contact-links">
            {contactLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span className="contact-link-number">
                  0{index + 1}
                </span>

                <span className="contact-link-name">
                  {link.name}
                </span>

                <span className="contact-link-detail">
                  {link.detail}
                </span>

                ↗
              </a>
            ))}
          </div>
        </div>

        <div className="contact-bottom">
          <span>THE OTHER HOURS © 2026</span>
          <span>OPEN TO NEW POSSIBILITIES.</span>
        </div>
      </motion.section>
    </motion.div>
  );
}
