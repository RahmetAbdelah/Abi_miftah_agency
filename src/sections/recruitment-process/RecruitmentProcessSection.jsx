import React, { useState } from "react";
import SectionHeading from "../../components/ui/SectionHeading.jsx";

export default function RecruitmentProcessSection({ content }) {
  const [openStep, setOpenStep] = useState(0);

  return (
    <section className="section process-section" id="process">
      <div className="container">
        <SectionHeading eyebrow={content.process.eyebrow} title={content.process.title} intro={content.process.intro} />
        <div className="process-layout">
          <div className="process-list">
            {content.process.steps.map(([title, description], index) => (
              <article className={`process-step ${openStep === index ? "is-active" : ""}`} key={title}>
                <button type="button" className="step-button" aria-expanded={openStep === index} onClick={() => setOpenStep(openStep === index ? -1 : index)}>
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="step-text"><strong>{title}</strong><span>{description}</span></span>
                  <span className="step-toggle" aria-hidden="true">{openStep === index ? "−" : "+"}</span>
                </button>
                {openStep === index && (
                  <div className="step-detail">
                    <strong>{content.process.detailTitle}</strong>
                    <ul>{content.process.details.slice(index === 0 ? 0 : Math.min(index - 1, 4), index === 0 ? 3 : Math.min(index + 2, content.process.details.length)).map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  </div>
                )}
              </article>
            ))}
          </div>
          <aside className="process-aside">
            <span className="process-aside-number">10</span>
            <span className="eyebrow">{content.process.eyebrow}</span>
            <h3>{content.process.title}</h3>
            <p>{content.process.intro}</p>
            <span className="aside-line" />
          </aside>
        </div>
      </div>
    </section>
  );
}
