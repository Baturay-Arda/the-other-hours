
import { motion } from "motion/react";
import "../styles/Contact.css";

function ArrowIcon({ direction = "right" }) {
  const rotations = {
    right: 0,
    down: 90,
    left: 180,
    up: -90,
  };

  if (direction === "both") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5 12H19M5 12L10 7M5 12L10 17M19 12L14 7M19 12L14 17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: `rotate(${rotations[direction]}deg)`,
      }}
    >
      <path
        d="M5 12H19M12 5L19 12L12 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
              Ideas & Collaborations.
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

                <ArrowIcon direction="right" />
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
