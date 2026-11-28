import React from "react";

export default function TrainingSection({ content }) {
  return (
    <section className="training-section">
      <div className="training-photo" role="img" aria-label={content.training.imageAlt}>
        <div className="training-photo-label"><span className="training-label-icon">✦</span>{content.training.imageLabel}</div>
      </div>
      <div className="training-copy">
        <span className="eyebrow">{content.training.eyebrow}</span>
        <h2>{content.training.title}</h2>
        <p>{content.training.intro}</p>
        <ul className="check-list">{content.training.topics.map((topic) => <li key={topic}><span aria-hidden="true">✓</span>{topic}</li>)}</ul>
      </div>
    </section>
  );
}
