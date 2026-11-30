import React from 'react';
import Marquee from './Marquee';

interface HeroProps {
  onOpenPopup: () => void;
}

/* Letters rise one by one out of a mask */
const Line: React.FC<{ text: string; start: number; className?: string }> = ({ text, start, className = '' }) => (
  <span className={`wm-line ${className}`.trim()} aria-hidden="true">
    {[...text].map((ch, i) => (
      <span className="wm-mask" key={i}>
        <span
          className={`wm-ch${ch === '.' ? ' is-dot' : ''}`}
          style={{ ['--d' as string]: `${start + i * 75}ms` }}
        >
          {ch}
        </span>
      </span>
    ))}
  </span>
);

/* СЕКЦИЯ 1: ИНТРО */
const Hero: React.FC<HeroProps> = ({ onOpenPopup }) => {
  return (
    <section id="hero">
      <div className="hero-body">
        <div className="hero-eyebrow">
          <span className="status-dot" />
          AI-native digital studio
        </div>

        <h1 className="wordmark" aria-label="HILVL .Studio">
          <Line text="HILVL" start={250} />
          <Line text=".Studio" start={650} className="wm-light" />
        </h1>

        <div className="hero-foot">
          <p className="hero-tagline">
            Websites, generative media and autonomous AI systems — built fast, shipped clean.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn magnetic" onClick={onOpenPopup}>
              Start a Project
              <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
            <a href="#works" className="btn btn-ghost magnetic">
              View works
            </a>
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
};

export default Hero;
