import React, { useEffect, useState } from 'react';

interface HeaderProps {
  onOpenPopup: () => void;
}

const links = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#works', label: 'Works' },
  { href: '#footer', label: 'Contact' },
];

/* Floating glass navigation bar */
const Header: React.FC<HeaderProps> = ({ onOpenPopup }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <a href="#hero" className="header-logo" aria-label="HILVL .Studio — home">
        <span className="header-logo-mark" />
        HILVL<span className="header-logo-dim">.Studio</span>
      </a>

      <nav className="header-nav" aria-label="Main">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="nav-link">
            {l.label}
          </a>
        ))}
      </nav>

      <button type="button" className="header-cta" onClick={onOpenPopup}>
        Start a Project
      </button>
    </header>
  );
};

export default Header;
