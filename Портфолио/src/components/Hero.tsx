import React from 'react';

/* СЕКЦИЯ 1: ИНТРО — original hero markup and reveal animation */
const Hero: React.FC = () => {
  return (
    <section id="hero">
      <div className="hero-logo">
        <div className="hero-eyebrow">
          <span className="status-dot" />
          AI-native digital studio
        </div>

        <h1 className="brand" aria-label="HILVL .Studio">
          <span className="brand-name" aria-hidden="true">
            <span className="base-letter">H</span>
            <span className="inner-letter">I</span>
            <span className="inner-letter">L</span>
            <span className="inner-letter">V</span>
            <span className="base-letter">L</span>
          </span>
          <span className="subtitle" aria-hidden="true">
            <span className="dot">.</span>Studio
          </span>
        </h1>

        <p className="hero-tagline">
          Websites, generative media and autonomous AI systems — built fast, shipped clean.
        </p>
      </div>

      <a href="#capabilities" className="scroll-hint" aria-label="Scroll to capabilities">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
};

export default Hero;
