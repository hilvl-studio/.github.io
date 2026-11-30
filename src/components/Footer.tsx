import React from 'react';
import SplitText from './SplitText';

interface FooterProps {
  onOpenPopup: () => void;
}

const CONTACT_EMAIL = 'hilvl.studio212@gmail.com';

/* СЕКЦИЯ 4: ФУТЕР — CTA opens the service popup */
const Footer: React.FC<FooterProps> = ({ onOpenPopup }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onOpenPopup();
  };

  return (
    <section id="footer">
      <div className="footer-content">
        <span className="eyebrow reveal">03 — Contact</span>
        <h2 className="footer-title">
          <SplitText text="Let's Create" />
          <br />
          <SplitText text="Something" delay={120} />
          <br />
          <SplitText text="Extraordinary" accent={['Extraordinary']} delay={240} />
        </h2>

        <div className="footer-actions reveal">
          <a href="#" className="btn btn-lg magnetic" onClick={handleClick}>
            Start a Project
            <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="footer-mail">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>

      <div className="footer-bar">
        <span>© {new Date().getFullYear()} HILVL .Studio</span>
        <a href="#hero">Back to top ↑</a>
      </div>
    </section>
  );
};

export default Footer;
