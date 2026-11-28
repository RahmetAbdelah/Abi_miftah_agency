import React from "react";
import SectionHeading from "../../components/ui/SectionHeading.jsx";

export default function WorkerWelfareSection({ content }) {
  return (
    <section className="section trust-section">
      <div className="container">
        <SectionHeading eyebrow={content.trust.eyebrow} title={content.trust.title} intro={content.trust.intro} />
        <div className="trust-grid">
          <article className="license-card">
            <span className="license-icon" aria-hidden="true">✓</span>
            <span className="eyebrow">{content.trust.licenseTitle}</span>
            <h3>{content.trust.license}</h3>
            <div className="license-number"><span>{content.trust.licenseNumber}</span><small>{content.footer.license}</small></div>
          </article>
          <article className="trust-list-card">
            <span className="eyebrow">{content.trust.commitmentsTitle}</span>
            <ul className="check-list">{content.trust.commitments.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
          </article>
          <article className="trust-list-card welfare-card">
            <span className="eyebrow">{content.trust.welfareTitle}</span>
            <ul className="check-list">{content.trust.welfare.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
            <small>{content.trust.note}</small>
          </article>
        </div>
      </div>
    </section>
  );
}
