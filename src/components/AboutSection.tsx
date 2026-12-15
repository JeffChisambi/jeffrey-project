import React, { useRef } from 'react';
import { ArrowDownCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ABOUT_SKILLS,
  EXPERIENCE,
  PROFILE_IMAGE,
  RECENT_WORKS,
} from '../data/content';
import { ArrowUpRightIcon } from './Icons';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (dir: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = 350;
    el.scrollBy({
      left: dir === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id="about-me" className="pf-section">
      <div className="pf-container">
        {/* Meet Meily 2-Column Editorial Block */}
        <div className="pf-split" style={{ alignItems: 'center' }}>
          {/* Left Bio, Skills, Experience */}
          <Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
              <div>
                <h2 className="pf-h2" style={{ marginBottom: 18 }}>
                  Meet Jeffrey aka Thelmer
                </h2>
                <p className="pf-subtitle" style={{ maxWidth: 520 }}>
                  I&apos;m Jeffrey, a Software Engineer and Digital Product Builder
                  passionate about using technology to solve meaningful problems. I
                  specialize in building scalable software, intelligent applications,
                  and digital experiences, combining engineering, creativity, and
                  problem-solving to turn ambitious ideas into reality.
                </p>
              </div>

              <hr className="pf-divider" />

              {/* Skill Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {ABOUT_SKILLS.map((skill) => (
                  <span key={skill} className="pf-chip">
                    {skill}
                  </span>
                ))}
              </div>

              <hr className="pf-divider" />

              {/* Experience Table */}
              <div className="pf-exp-list">
                {EXPERIENCE.map((item) => (
                  <div key={`${item.role}-${item.company}`} className="pf-exp-row">
                    <span style={{ color: 'rgba(255,255,255,0.62)' }}>{item.role}</span>
                    <span
                      className="pf-exp-company"
                      style={{ color: 'rgba(255,255,255,0.88)', fontWeight: 400 }}
                    >
                      {item.company}
                    </span>
                    <span
                      style={{
                        color: 'rgba(255,255,255,0.52)',
                        textAlign: 'right',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {item.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Rounded Portrait */}
          <Reveal delay={120}>
            <div
              className="pf-media-frame"
              style={{
                aspectRatio: '1 / 1.04',
                maxHeight: 640,
                width: '100%',
              }}
            >
              <img
                src={PROFILE_IMAGE}
                alt="profile pic"
                loading="lazy"
                className="pf-img-mono"
              />
            </div>
          </Reveal>
        </div>

        {/* Recent Works Header + Interactive Slider */}
        <Reveal delay={100}>
          <div style={{ marginTop: 64 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 24,
              }}
            >
              <a
                href="#projects"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: 16,
                  fontWeight: 400,
                  color: 'rgba(255,255,255,0.84)',
                  letterSpacing: '-0.01em',
                }}
              >
                <span>Recent Works</span>
                <ArrowDownCircle size={18} strokeWidth={1.5} style={{ opacity: 0.72 }} />
              </a>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className="pf-circle-nav-btn"
                  aria-label="Previous recent works"
                  onClick={() => scrollCarousel('prev')}
                >
                  <ChevronLeft size={18} strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  className="pf-circle-nav-btn"
                  aria-label="Next recent works"
                  onClick={() => scrollCarousel('next')}
                >
                  <ChevronRight size={18} strokeWidth={1.6} />
                </button>
              </div>
            </div>

            <div ref={carouselRef} className="pf-carousel-scroll">
              {RECENT_WORKS.map((work, idx) => {
                const isExternal = work.href.startsWith('http');
                const isNoDomain = work.href === '#top';
                return (
                  <a
                    key={work.id}
                    href={work.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    onClick={
                      isNoDomain
                        ? () => {
                            window.dispatchEvent(
                              new CustomEvent('pf:orb-whisper', {
                                detail: {
                                  message: 'I have no domain for this at the moment.',
                                  mood: 'curious',
                                  ms: 4200,
                                },
                              })
                            );
                          }
                        : undefined
                    }
                    className="pf-project-tile pf-carousel-card"
                    aria-label={`Recent work case study ${idx + 1}`}
                  >
                    <img src={work.image} alt={work.alt} loading="lazy" />
                    <div className="pf-project-overlay">
                      <span className="pf-case-pill">
                        <span>View Casestudy</span>
                        <ArrowUpRightIcon size={14} />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
