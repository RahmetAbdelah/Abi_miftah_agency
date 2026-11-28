import React from "react";
import SectionHeading from "../../components/ui/SectionHeading.jsx";

export default function AboutSection({ content }) {
  const symbols = ["◇", "✓", "✦", "♡"];

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-intro">
          <div className="about-photo-wrap">
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85" alt={content.about.imageAlt} loading="lazy" />
            <div className="photo-caption"><span className="caption-dot" />{content.about.years} <strong>2004</strong></div>
          </div>
          <div className="about-copy">
            <SectionHeading eyebrow={content.about.eyebrow} title={content.about.title} align="start" />
            <p>{content.about.body}</p>
            <p>{content.about.detail}</p>
            <div className="about-metrics">
              <div><strong>2004</strong><span>{content.about.years}</span></div>
              <div><strong>15,000+</strong><span>{content.about.workers}</span></div>
            </div>
            <p className="history-note">{content.about.historyNote}</p>
            <a className="text-link" href="#process">{content.process.title}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="purpose-grid">
          <article className="purpose-card">
            <span className="card-kicker">01</span><span className="line-icon" aria-hidden="true">◎</span>
            <h3>{content.about.visionTitle}</h3><p>{content.about.vision}</p>
          </article>
          <article className="purpose-card purpose-card-featured">
            <span className="card-kicker">02</span><span className="line-icon" aria-hidden="true">↗</span>
            <h3>{content.about.missionTitle}</h3><p>{content.about.mission}</p>
          </article>
        </div>
        <div className="values-block">
          <div className="values-heading"><span className="eyebrow">{content.about.valuesTitle}</span><span className="gold-rule" /></div>
          <div className="values-grid">
            {content.about.values.map(([title, description], index) => (
              <article className="value-item" key={title}>
                <span className="value-icon" aria-hidden="true">{symbols[index]}</span>
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </div>
        <blockquote className="ceo-quote">
          <span className="quote-mark" aria-hidden="true">“</span>
          <p>{content.about.quote}</p>
          <cite>{content.about.quoteBy}</cite>
        </blockquote>
      </div>
    </section>
  );
}
