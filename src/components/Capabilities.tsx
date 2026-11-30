import React from 'react';
import SplitText from './SplitText';

/* СЕКЦИЯ 2: ИИ-КОМПЕТЕНЦИИ — original content and order */
const pillars = [
  {
    title: 'AI-Assisted Development & Rapid Prototyping',
    text: 'Leveraging state-of-the-art AI coding assistants, LLM-based code generation, and automated debugging workflows to independently architect websites, browser-based games, and applications. This methodology drastically compresses MVP development timelines, skipping traditional engineering bottlenecks.',
  },
  {
    title: 'Generative AI for Commercial Media Production',
    text: 'Applying cutting-edge generative image synthesis and AI video pipelines to produce and edit commercial-grade visual assets. Utilizing advanced prompt engineering techniques to guarantee consistent, brand-aligned aesthetic outputs at scale.',
  },
  {
    title: 'Local LLM Deployment & Autonomous AI Agents',
    text: 'Configuring and deploying large language models inside local, on-premise environments via CLI and terminal infrastructure. Designing and orchestrating autonomous AI agent pipelines for deep workflow automation and secure, self-hosted AI architecture management.',
  },
];

const Capabilities: React.FC = () => {
  return (
    <section id="capabilities">
      <div className="cap-layout">
        <header className="cap-aside">
          <span className="eyebrow reveal">01 — Services</span>
          <h2 className="section-title">
            <SplitText text="Core Capabilities" accent={['Capabilities']} />
          </h2>
        </header>

        <div className="cap-list">
          {pillars.map((p, i) => (
            <article className="cap-row spot reveal" key={p.title}>
              <span className="cap-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="cap-body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
              <span className="cap-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
