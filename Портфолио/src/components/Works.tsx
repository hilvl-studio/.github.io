import React from 'react';

/* СЕКЦИЯ 3: SELECTED WORKS — original content, order, and filenames (extension changed to .webp) */
const works = [
  { src: '1.webp', alt: 'Project 1', title: 'HILVL Studio Interface', category: 'UI/UX Design' },
  { src: '2.webp', alt: 'Project 2', title: 'Cafe Menu System', category: 'Frontend Dev' },
  { src: '3.webp', alt: 'Project 3', title: 'Cafe Light Theme', category: 'Component Library' },
  { src: '4.webp', alt: 'Project 4', title: 'Vortex.Art Platform', category: 'WebGL Experience' },
  { src: '5.webp', alt: 'Project 5', title: 'Bakery Section', category: 'Product Design' },
  { src: '6.webp', alt: 'Project 6', title: 'M n Dubai Casa', category: 'Mobile Menu App' },
];

const Works: React.FC = () => {
  return (
    <section id="works">
      <div className="section-inner">
        <header className="section-head reveal">
          <span className="eyebrow">02 — Portfolio</span>
          <h2 className="section-title">Selected Works</h2>
        </header>

        <div className="works-grid">
          {works.map((work, i) => (
            <figure
              className="work-item reveal"
              key={work.src}
              style={{ ['--delay' as string]: `${(i % 2) * 90}ms` }}
            >
              <div className="work-img-box">
                <div className="work-chrome" aria-hidden="true">
                  <i /><i /><i />
                </div>
                <div className="work-shot">
                  <img src={work.src} alt={work.alt} loading="lazy" decoding="async" />
                </div>
              </div>
              <figcaption className="work-info">
                <span className="work-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="work-title">{work.title}</span>
                <span className="work-category">{work.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
