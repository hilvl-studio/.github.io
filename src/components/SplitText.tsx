import React from 'react';

interface SplitTextProps {
  text: string;
  className?: string;
  /* words that should be wrapped in <em> (accent colour) */
  accent?: string[];
  delay?: number;
}

/* Splits a heading into masked words that rise into place when `.split` gets `.in-view`. */
const SplitText: React.FC<SplitTextProps> = ({ text, className = '', accent = [], delay = 0 }) => {
  const words = text.split(' ');
  return (
    <span className={`split ${className}`.trim()} aria-label={text}>
      {words.map((w, i) => (
        <React.Fragment key={`${w}-${i}`}>
          <span className="sw-mask" aria-hidden="true">
            <span
              className={`sw-word${accent.includes(w) ? ' is-accent' : ''}`}
              style={{ ['--i' as string]: i, ['--base' as string]: `${delay}ms` }}
            >
              {w}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
};

export default SplitText;
