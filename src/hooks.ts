import { useEffect, useState } from 'react';

const clamp = (v: number, min = 0, max = 1) => Math.min(Math.max(v, min), max);

/* Adds `.in-view` to every `.reveal` / `.split` element once it enters the viewport. */
export function useRevealOnScroll() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal, .split'));

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in-view'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/*
 * Scroll-driven effects, one rAF-throttled listener:
 *  --progress  0..1 page scroll (progress bar)
 *  --hero-p    0..1 while the hero scrolls away (wordmark parallax / fade)
 *  --dim       0..1 how strongly the background is darkened behind content
 *  --py        per-image parallax offset inside .work-shot frames
 * Returns `true` once the background is far off-screen so it can be paused.
 */
export function useScrollEffects(): boolean {
  const [bgPaused, setBgPaused] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const shots = Array.from(document.querySelectorAll<HTMLElement>('.work-shot'));
    let ticking = false;
    let paused = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = Math.max(1, root.scrollHeight - vh);

      root.style.setProperty('--progress', clamp(y / max).toFixed(4));
      root.style.setProperty('--hero-p', clamp(y / (vh * 0.9)).toFixed(4));
      root.style.setProperty('--dim', clamp((y - vh * 0.15) / (vh * 1.1)).toFixed(4));

      shots.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.setProperty('--py', `${(offset * -36).toFixed(1)}px`);
      });

      const shouldPause = y > vh * 2.4;
      if (shouldPause !== paused) {
        paused = shouldPause;
        setBgPaused(shouldPause);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return bgPaused;
}

/* Cursor-following light inside any `.spot` element (sets --mx / --my). */
export function useSpotlight() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('.spot');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
}

/* Buttons marked `.magnetic` drift slightly toward the cursor. */
export function useMagnetic() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.magnetic'));
    const cleanups = els.map((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.32}px)`;
      };
      const leave = () => {
        el.style.transform = '';
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);
}

/* Which section is currently in the middle of the viewport. */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState('');

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join('|')]);

  return active;
}
