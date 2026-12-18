"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";

const email = "saumya.doharey014@gmail.com";

const footerConfig = {
  email: `mailto:${email}`,
  // Paste a real booking page here (Google Calendar appointment schedule,
  // Cal.com or Calendly). Until then, the button opens a pre-filled email.
  booking: "",
  callRequest: `mailto:${email}?subject=${encodeURIComponent("Let’s set up a call")}&body=${encodeURIComponent("Hi Saumya,\n\nI’d like to talk about a project. A few times that work for me:\n\n")}`,
  linkedin: "https://www.linkedin.com/in/saumya-doharey-0b3109312",
  instagram: "https://www.instagram.com/saumya.04/",
};

export default function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Contact and social links">
      <div className="site-footer-hero">
        <h2 className="site-footer-headline">
          Let’s design
          <span>meaningful work together.</span>
        </h2>

        <div className="site-footer-contact-grid">
          <div className="site-footer-contact-item">
            <span className="site-footer-label">Email</span>
            <a className="site-footer-contact-link" href={footerConfig.email}>
              {email}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="site-footer-contact-item">
            <span className="site-footer-label">Call Me / Calendar</span>
            <a
              className="site-footer-contact-link"
              href={footerConfig.booking || footerConfig.callRequest}
              {...(footerConfig.booking ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {footerConfig.booking ? "Book a time" : "Request a call"}
              <CalendarDays size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="site-footer-contact-item">
            <span className="site-footer-label">Social</span>
            <div className="site-footer-social-pills">
              <a href={footerConfig.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in <ArrowUpRight size={11} aria-hidden="true" /></a>
              <a href={footerConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎ <ArrowUpRight size={11} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <nav className="site-footer-socials" aria-label="Social links">
          <a href={footerConfig.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN</a>
          <a href={footerConfig.instagram} target="_blank" rel="noopener noreferrer">INSTAGRAM</a>
        </nav>
        <span className="site-footer-credit">© {new Date().getFullYear()} SAUMYA DOHAREY</span>
        <a className="site-footer-backtop" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
