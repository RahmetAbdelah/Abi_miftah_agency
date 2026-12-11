import React from "react";
import SectionHeading from "../../components/ui/SectionHeading.jsx";

const serviceImages = [
  "/images/service-housekeeping.jpg",
  "/images/service-childcare.jpg",
  "/images/service-caregiver.jpg",
  "/images/service-cook.jpg",
  "/images/service-employer.jpg",
  "/images/transportation.png",
  "/images/service-worker.jpg",
];

export default function ServicesSection({ content }) {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading eyebrow={content.services.eyebrow} title={content.services.title} intro={content.services.intro} />
        <div className="services-grid">
          {content.services.items.map(([title, description, number], index) => (
            <article className={`service-card ${index === 0 ? "service-card-large" : ""}`} key={title}>
              <img src={serviceImages[index]} alt={content.services.imageAlts[index]} loading="lazy" />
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
