import React from 'react';

const items = [
  'AI-Assisted Development',
  'Generative Media Production',
  'Local LLM Deployment',
  'Autonomous AI Agents',
];

/* Endless services ticker (content is taken from the capabilities list) */
const Marquee: React.FC = () => {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div className="marquee-group" key={k}>
            {row.map((t, i) => (
              <span className="marquee-item" key={`${k}-${i}`}>
                {t}
                <i className="marquee-star" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
