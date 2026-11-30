import React, { useEffect, useState } from 'react';
import { useActiveSection } from '../hooks';

interface HeaderProps {
  onOpenPopup: () => void;
}

const links = [
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'works', label: 'Works' },
  { id: 'footer', label: 'Contact' },
];

const ids = links.map((l) => l.id);

/* Top bar: logo, numbered section nav with active state, CTA, mobile menu */
const Header: React.FC<HeaderProps> = ({ onOpenPopup }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className={`site-header${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
        <a href="#hero" className="header-logo" aria-label="HILVL .Studio — home" onClick={() => setMenuOpen(false)}>
          <span className="header-logo-mark" />
          <span>
            HILVL<span className="header-logo-dim">.Studio</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Main">
          {links.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} className={`nav-link${active === l.id ? ' active' : ''}`}>
              <span className="nav-num">{String(i + 1).padStart(2, '0')}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <button type="button" className="btn btn-sm header-cta" onClick={onOpenPopup}>
            Start a Project
          </button>
          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <i />
            <i />
          </button>
        </div>

        <div className="mobile-menu" aria-hidden={!menuOpen}>
          {links.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setMenuOpen(false)}>
              <span className="nav-num">{String(i + 1).padStart(2, '0')}</span>
              {l.label}
            </a>
          ))}
          <button
            type="button"
            className="btn"
            onClick={() => {
              setMenuOpen(false);
              onOpenPopup();
            }}
          >
            Start a Project
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;
