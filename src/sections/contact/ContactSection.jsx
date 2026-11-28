import React from "react";
import SectionHeading from "../../components/ui/SectionHeading.jsx";

export default function ContactSection({ content }) {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <SectionHeading eyebrow={content.contact.eyebrow} title={content.contact.title} intro={content.contact.intro} align="start" />
        </div>
        <div className="contact-grid">
          <div className="contact-details">
            <div className="contact-detail"><span className="contact-icon" aria-hidden="true">⌖</span><div><span>{content.contact.addressLabel}</span><p>{content.contact.address}</p></div></div>
            <div className="contact-detail"><span className="contact-icon" aria-hidden="true">@</span><div><span>{content.contact.emailLabel}</span><a href="mailto:hello@abimiftahagency.com">hello@abimiftahagency.com</a></div></div>
            <div className="contact-detail"><span className="contact-icon" aria-hidden="true">↗</span><div><span>{content.contact.websiteLabel}</span><a href="https://www.abimiftahagency.com" target="_blank" rel="noreferrer">www.abimiftahagency.com</a></div></div>
            <iframe
              className="contact-map"
              title={content.contact.mapTitle}
              src="https://maps.google.com/maps?q=Piazza%2C%20Addis%20Ababa%2C%20Ethiopia&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
