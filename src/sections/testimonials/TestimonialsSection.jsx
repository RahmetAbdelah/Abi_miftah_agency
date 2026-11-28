import React, { useRef, useState } from "react";
import SectionHeading from "../../components/ui/SectionHeading.jsx";

export default function TestimonialsSection({ content }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function updateActiveIndex() {
    const track = trackRef.current;
    if (!track) return;
    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    const cards = Array.from(track.children);
    const nearestIndex = cards.reduce((nearest, card, index) => {
      const bounds = card.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - trackCenter);
      return distance < nearest.distance ? { index, distance } : nearest;
    }, { index: 0, distance: Number.POSITIVE_INFINITY });
    setActiveIndex(nearestIndex.index);
  }

  function goToSlide(index) {
    const slide = trackRef.current?.children[index];
    if (slide) slide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  return (
    <section className="section testimonials-section" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading eyebrow={content.testimonials.eyebrow} title={content.testimonials.title} intro={content.testimonials.intro} />
        <div className="testimonial-carousel">
          <div className="testimonial-controls">
            <p className="testimonial-note">{content.testimonials.note}</p>
            <div className="testimonial-arrows">
              <button type="button" onClick={() => goToSlide(Math.max(activeIndex - 1, 0))} disabled={activeIndex === 0} aria-label={content.testimonials.previous}>‹</button>
              <button type="button" onClick={() => goToSlide(Math.min(activeIndex + 1, content.testimonials.slides.length - 1))} disabled={activeIndex === content.testimonials.slides.length - 1} aria-label={content.testimonials.next}>›</button>
            </div>
          </div>
          <div className="testimonial-track" ref={trackRef} onScroll={updateActiveIndex} aria-label={content.testimonials.title} tabIndex="0">
            {content.testimonials.slides.map(([quote, person, label], index) => (
              <article className="testimonial-card" key={`${person}-${index}`}>
                <span className="testimonial-sample-label">{label}</span>
                <span className="testimonial-mark" aria-hidden="true">“</span>
                <span className="testimonial-stars" aria-hidden="true">✦ ✦ ✦</span>
                <blockquote>{quote}</blockquote>
                <div className="testimonial-author">
                  <span className="testimonial-avatar" aria-hidden="true">{index + 1}</span>
                  <div><strong>{person}</strong><span>{label}</span></div>
                </div>
              </article>
            ))}
          </div>
          <div className="testimonial-pagination" aria-label="Testimonial slides">
            {content.testimonials.slides.map(([, person], index) => (
              <button
                type="button"
                key={`${person}-dot-${index}`}
                className={index === activeIndex ? "is-active" : ""}
                aria-label={`${index + 1} / ${content.testimonials.slides.length}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
