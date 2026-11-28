import React, { useEffect, useRef, useState } from "react";

function AnimatedStat({ value, label }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const duration = 900;
      const started = performance.now();
      let frame;
      const update = (now) => {
        const progress = Math.min((now - started) / duration, 1);
        setCount(Math.floor(Number(value) * progress));
        if (progress < 1) frame = requestAnimationFrame(update);
      };
      frame = requestAnimationFrame(update);
      observer.disconnect();
      return () => cancelAnimationFrame(frame);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return <div ref={ref} className="hero-stat"><strong>{count.toLocaleString()}+</strong><span>{label}</span></div>;
}

export default function HeroSection({ content }) {
  return (
    <section className="hero" id="home">
      <div className="hero-image" role="img" aria-label={content.hero.imageAlt} />
      <div className="hero-shade" />
      <div className="container hero-content">
        <div className="hero-copy">
          <span className="hero-eyebrow"><span />{content.hero.eyebrow}</span>
          <h1>{content.hero.title}</h1>
          <p>{content.hero.description}</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#services">{content.hero.services}<span aria-hidden="true">↗</span></a>
            <a className="button button-outline" href="#contact">{content.hero.contact}</a>
          </div>
        </div>
        <div className="hero-trust"><span className="trust-seal" aria-hidden="true">✓</span><span>{content.hero.license}</span></div>
      </div>
      <div className="hero-stats container">
        <AnimatedStat value={22} label={content.hero.experience} />
        <span className="stat-divider" />
        <AnimatedStat value={15000} label={content.hero.deployments} />
        <span className="stat-divider" />
        <div className="hero-stat license-stat"><strong>LIC107050</strong><span>{content.hero.license}</span></div>
      </div>
    </section>
  );
}
