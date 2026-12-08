import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import PixelPeek from "./PixelPeek";
import SectionTitle from "./SectionTitle";
import "../Component/contact.css";

const CONTACT_EMAIL = "meetrajparmar556@gmail.com";

const socialLinks = [
  {
    icon: <FaGithub />,
    href: "https://github.com/Meerchi2754",
    label: "GitHub",
    className: "github",
  },
  {
    icon: <FaLinkedin />,
    href: "https://linkedin.com/in/meetrajparmar",
    label: "LinkedIn",
    className: "linkedin",
  },
  {
    icon: <FaEnvelope />,
    href: `mailto:${CONTACT_EMAIL}`,
    label: "Email",
    className: "email",
  },
];

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-content">
        <SectionTitle index="04" label="Contact" lead="Get in" highlight="Touch" onColor />
        <p className="contact-subtitle">
          Have a project in mind or want to collaborate? Feel free to reach out!
        </p>

        <div className="contact-info">
          <div className="info-item">
            <FaEnvelope aria-hidden="true" />
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <div className="info-item">
            <FaMapMarkerAlt aria-hidden="true" />
            <span>Based in Surat, Gujarat, India</span>
          </div>
        </div>

        <div className="social-links">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`social-icon ${social.className}`}
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Sits on the divider line, below the social links. */}
        <PixelPeek />
      </div>
      {/* Divider the portrait sits on. */}
      <div className="footer-line" aria-hidden="true" />
    </div>
  );
};

export default Contact;
