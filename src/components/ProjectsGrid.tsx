import React, { useEffect, useRef } from 'react';
import { GridProject, LINKS, PORTFOLIO_GRID } from '../data/content';
import { ArrowUpRightIcon } from './Icons';
import { Reveal } from './Reveal';

const LEFT_COL = PORTFOLIO_GRID.slice(0, 3);
const CENTER_COL = PORTFOLIO_GRID.slice(3, 6);
const RIGHT_COL = PORTFOLIO_GRID.slice(6, 9);

const renderTile = (item: GridProject, delayMs: number, tileIndex: number, isCenter: boolean) => {
  const isExternal = !item.isProfile;
  return (
    <Reveal key={item.id} delay={delayMs}>
      <a
        href={item.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={`pf-project-tile${isCenter ? ' pf-project-tile-center' : ''}`}
        aria-label={item.isProfile ? 'About Me' : `View Casestudy ${tileIndex + 1}`}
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
};

export const ProjectsGrid: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const centerColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const section = sectionRef.current;
      const centerCol = centerColRef.current;
      if (!section || !centerCol) return;

      if (window.innerWidth <= 900) {
        centerCol.style.transform = '';
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewH = window.innerHeight || 900;
      // Normalized progress [-1, 1] as section travels through the viewport
      const progress = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.35 - viewH * 0.5) / viewH));
      const offsetY = progress * 24;
      centerCol.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="pf-section pf-projects-section"
    >
      <div className="pf-projects-wrap">
        <div className="pf-projects-grid">
          {/* Left Column (1fr, staggered downward) */}
          <div className="pf-projects-col pf-projects-col-side">
            {LEFT_COL.map((item, idx) => renderTile(item, idx * 70, idx, false))}
          </div>

          {/* Center Column (1.2fr, elevated focal column matching portfolite.framer.website) */}
          <div ref={centerColRef} className="pf-projects-col pf-projects-col-center">
            {CENTER_COL.map((item, idx) => renderTile(item, 40 + idx * 70, 3 + idx, true))}
          </div>

          {/* Right Column (1fr, staggered downward) */}
          <div className="pf-projects-col pf-projects-col-side">
            {RIGHT_COL.map((item, idx) => renderTile(item, 80 + idx * 70, 6 + idx, false))}
          </div>
        </div>
      </div>

      {/* Bottom CTA Row */}
      <div className="pf-container">
        <Reveal delay={120}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 16,
              marginTop: 56,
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
