import React, { useState } from "react";

const links = [
  ["home", "#home"],
  ["about", "#about"],
  ["services", "#services"],
  ["global", "#global"],
  ["contact", "#contact"],
];

export default function Header({ content, language, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function chooseLanguage(event) {
    onLanguageChange(event.target.value);
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="#home" aria-label={`${content.name} ${content.agency}`}>
          <span className="brand-mark" aria-hidden="true">AM</span>
          <span className="brand-copy">
            <strong>{content.name}</strong>
            <span>{content.agency}</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? content.ui.closeMenu : content.ui.openMenu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="primary-navigation" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label={content.nav.label}>
          {links.map(([key, href]) => (
            <a key={key} href={href} onClick={() => setMenuOpen(false)}>{content.nav[key]}</a>
          ))}
        </nav>
        <label className="language-select">
          <span className="sr-only">{content.ui.language}</span>
          <select value={language} onChange={chooseLanguage} aria-label={content.ui.language}>
            <option value="en">EN</option>
            <option value="am">አማ</option>
            <option value="ar">العربية</option>
          </select>
          <span className="language-chevron" aria-hidden="true">⌄</span>
        </label>
      </div>
    </header>
  );
}
