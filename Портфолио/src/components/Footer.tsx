import React from 'react';

interface FooterProps {
  onOpenPopup: () => void;
}

const CONTACT_EMAIL = 'hilvl.studio212@gmail.com';

/* СЕКЦИЯ 4: ФУТЕР — original content; CTA opens the service popup */
const Footer: React.FC<FooterProps> = ({ onOpenPopup }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onOpenPopup();
  };

  return (
    <section id="footer">
      <div className="footer-content reveal">
        <span className="eyebrow">03 — Contact</span>
        <h2>
          Let's Create Something <em>Extraordinary</em>
        </h2>
        <div className="footer-actions">
          <a href="#" className="cta-btn" onClick={handleClick}>
            Start a Project
            <span className="cta-arrow" aria-hidden="true">→</span>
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
