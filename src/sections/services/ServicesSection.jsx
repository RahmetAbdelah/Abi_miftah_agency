import React from "react";
import SectionHeading from "../../components/ui/SectionHeading.jsx";

const serviceImages = [
  "photo-1581578731548-c64695cc6952",
  "photo-1544005313-94ddf0286df2",
  "photo-1576091160550-2173dba999ef",
  "photo-1556911220-bff31c812dba",
  "photo-1500648767791-00dcc994a43e",
  "photo-1556761175-b413da4baf72",
  "photo-1504307651254-35680f356dfd",
];

export default function ServicesSection({ content }) {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading eyebrow={content.services.eyebrow} title={content.services.title} intro={content.services.intro} />
        <div className="services-grid">
          {content.services.items.map(([title, description, number], index) => (
            <article className={`service-card ${index === 0 ? "service-card-large" : ""}`} key={title}>
              <img src={`https://images.unsplash.com/${serviceImages[index]}?auto=format&fit=crop&w=900&q=82`} alt={content.services.imageAlts[index]} loading="lazy" />
              <div className="service-overlay" />
              <span className="service-number">{number}</span>
              <div className="service-content">
                <span className="service-category">{content.services.labels[index % content.services.labels.length]}</span>
                <h3>{title}</h3><p>{description}</p>
                <a href="#contact" aria-label={`${title} — ${content.nav.contact}`}><span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
