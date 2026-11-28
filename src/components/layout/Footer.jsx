import React from "react";

const links = [
  ["home", "#home"],
  ["about", "#about"],
  ["services", "#services"],
  ["global", "#global"],
  ["contact", "#contact"],
];

const socialLinks = [
  {
    key: "twitter",
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 5.9a8.3 8.3 0 0 1-2.36.65 4.12 4.12 0 0 0 1.8-2.27 8.23 8.23 0 0 1-2.6.99 4.1 4.1 0 0 0-7 3.74A11.64 11.64 0 0 1 3.39 4.7a4.1 4.1 0 0 0 1.27 5.48 4.07 4.07 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.11 4.11 0 0 0 3.83 2.85A8.24 8.24 0 0 1 2 18.37a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.68l-.01-.53A8.34 8.34 0 0 0 22 5.9Z" /></svg>,
  },
  {
    key: "linkedin",
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 8.5H2V22h3.2V8.5ZM3.6 2a1.86 1.86 0 1 0 0 3.72A1.86 1.86 0 0 0 3.6 2ZM22 13.65c0-4.06-2.17-5.95-5.06-5.95a4.37 4.37 0 0 0-3.93 2.16V8.5H9.8V22H13v-6.68c0-1.76.33-3.47 2.52-3.47 2.16 0 2.19 2.02 2.19 3.58V22H22v-8.35Z" /></svg>,
  },
  {
    key: "facebook",
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-9.16h3.08l.46-3.58H13.5V6.97c0-1.04.29-1.75 1.78-1.75h1.9V2.02C16.85 1.9 15.69 1.8 14.33 1.8c-2.84 0-4.79 1.73-4.79 4.9v2.56H6.32v3.58h3.22V22h3.96Z" /></svg>,
  },
];

export default function Footer({ content, onLanguageChange }) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="brand brand-footer" href="#home">
            <span className="brand-mark" aria-hidden="true">AM</span>
            <span className="brand-copy"><strong>{content.name}</strong><span>{content.agency}</span></span>
          </a>
          <p>{content.footer.description}</p>
          <span className="footer-tagline">{content.footer.tagline}</span>
          <div className="footer-social">
            <span>{content.footer.socialTitle}</span>
            <div className="social-icons">
              {socialLinks.map(({ key, icon }) => (
                <a
                  key={key}
                  href="#"
                  aria-label={content.footer.social[key]}
                  title={content.footer.social[key]}
                  data-link-placeholder
                  onClick={(event) => event.preventDefault()}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-links">
          <h3>{content.footer.quickLinks}</h3>
          {links.map(([key, href]) => <a key={key} href={href}>{content.nav[key]}</a>)}
        </div>
        <div className="footer-contact">
          <h3>{content.footer.contact}</h3>
          <a href="mailto:hello@abimiftahagency.com">hello@abimiftahagency.com</a>
          <a href="https://www.abimiftahagency.com" target="_blank" rel="noreferrer">www.abimiftahagency.com</a>
          <span>{content.trust.licenseNumber} · {content.footer.license}</span>
          <label className="footer-language">
            <span>{content.footer.language}</span>
            <select value={content.language} onChange={(event) => onLanguageChange(event.target.value)} aria-label={content.footer.language}>
              <option value="en">English</option><option value="am">አማርኛ</option><option value="ar">العربية</option>
            </select>
          </label>
        </div>
      </div>
      <div className="footer-bottom container">
        <p>{content.footer.copyright.replace("{year}", new Date().getFullYear())}</p>
        <a href="#home">{content.footer.backToTop}<span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
