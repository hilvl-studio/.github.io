import { useState, useCallback, useLayoutEffect } from 'react';
import AuroraBackground from './components/AuroraBackground';
import { THEME, applyTheme } from './theme';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Works from './components/Works';
import Footer from './components/Footer';
import ServicePopup from './components/ServicePopup';
import Header from './components/Header';
import { useRevealOnScroll, useScrollEffects, useSpotlight, useMagnetic } from './hooks';

/*
 * Layer structure:
 *  - .bg-fixed  (z 0): AuroraBackground WebGL canvas, fixed behind the whole page
 *  - .bg-grid   (z 1): faint grid + film grain
 *  - .bg-dim    (z 1): scroll-driven darkening so content stays readable
 *  - .site-content (z 10): all sections and UI
 */

function App() {
  const [popupOpen, setPopupOpen] = useState(false);
  const bgPaused = useScrollEffects();
  useLayoutEffect(() => applyTheme(THEME), []);

  useRevealOnScroll();
  useSpotlight();
  useMagnetic();

  const openPopup = useCallback(() => setPopupOpen(true), []);
  const closePopup = useCallback(() => setPopupOpen(false), []);

  return (
    <>
      <Header onOpenPopup={openPopup} />

      <div className="bg-fixed" aria-hidden="true">
        <AuroraBackground base={THEME.base} c1={THEME.c1} c2={THEME.c2} c3={THEME.c3} paused={bgPaused} />
      </div>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-dim" aria-hidden="true" />

      <main className="site-content">
        <Hero onOpenPopup={openPopup} />
        <Capabilities />
        <Works />
        <Footer onOpenPopup={openPopup} />
      </main>

      <ServicePopup isOpen={popupOpen} onClose={closePopup} />
    </>
  );
}

export default App;
