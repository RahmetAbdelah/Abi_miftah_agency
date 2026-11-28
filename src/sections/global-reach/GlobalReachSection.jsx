import React from "react";
import SectionHeading from "../../components/ui/SectionHeading.jsx";

const countryFlags = ["🇸🇦", "🇦🇪", "🇰🇼", "🇶🇦", "🇯🇴"];

export default function GlobalReachSection({ content }) {
  return (
    <section className="section global-section" id="global">
      <div className="container global-layout">
        <div className="global-copy">
          <SectionHeading eyebrow={content.global.eyebrow} title={content.global.title} intro={content.global.intro} align="start" />
          <div className="country-grid">
            {content.global.countries.map((country, index) => (
              <div className="country-card" key={country}><span aria-hidden="true">{countryFlags[index]}</span><strong>{country}</strong><span className="country-arrow" aria-hidden="true">↗</span></div>
            ))}
          </div>
        </div>
        <div className="map-card">
          <img src="https://images.unsplash.com/photo-1524666041070-9fc1b0112e8d?auto=format&fit=crop&w=1100&q=85" alt={content.global.imageAlt} loading="lazy" />
          <div className="map-shade" />
          <div className="map-origin"><span className="map-point" /><span>{content.global.origin}</span></div>
          <div className="map-destinations">
            {content.global.countries.map((country, index) => <span key={country} style={{ "--point-index": index }} className="map-point-destination" aria-label={country} />)}
          </div>
          <div className="map-legend"><span>{content.global.origin}</span><span className="map-legend-line" /><span>{content.global.destinations}</span></div>
        </div>
      </div>
      <div className="container partner-note"><span className="partner-symbol" aria-hidden="true">✦</span><p>{content.global.intro}</p></div>
    </section>
  );
}
