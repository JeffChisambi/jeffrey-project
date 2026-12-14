import React from 'react';
import { LINKS, PORTFOLIO_GRID } from '../data/content';
import { ArrowUpRightIcon } from './Icons';
import { Reveal } from './Reveal';

export const ProjectsGrid: React.FC = () => {
  return (
    <section id="projects" className="pf-section" style={{ paddingTop: 28 }}>
      <div className="pf-container">
        <div className="pf-projects-grid">
          {PORTFOLIO_GRID.map((item, idx) => {
            const isExternal = !item.isProfile;
            return (
              <Reveal key={item.id} delay={(idx % 3) * 70}>
                <a
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="pf-project-tile"
                  aria-label={item.isProfile ? 'Meet Meily — About Me' : `View Casestudy ${idx + 1}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className={item.isProfile ? 'pf-img-mono' : undefined}
                  />
                  <div className="pf-project-overlay">
                    <span className="pf-case-pill">
                      <span>{item.isProfile ? 'About Me' : 'View Casestudy'}</span>
                      <ArrowUpRightIcon size={13} />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom CTA Row */}
        <Reveal delay={120}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 14,
              marginTop: 48,
            }}
          >
            <a href="#projects" className="pf-btn pf-btn-secondary">
              All Projects
            </a>
            <a
              href={LINKS.bookCall}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-btn pf-btn-primary"
            >
              Book a Free Call
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
