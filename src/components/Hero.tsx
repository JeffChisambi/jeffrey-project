import React from 'react';
import { BRAND_LOGOS, LINKS } from '../data/content';
import { HeroVideo } from './HeroVideo';
import { BrandLogoItem, ScrollDownChevronIcon } from './Icons';
import { InteractiveAvatar } from './InteractiveAvatar';

const HERO_WORDS = [
  'Software',
  'That',
  'Stand',
  'for',
  'Something',
];

export const Hero: React.FC = () => {
  // Repeat logos 4x in each half for an ultra-smooth seamless marquee on ultra-wide screens
  const marqueeItems = [...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <section id="top" className="pf-hero">
      {/* Seamless looping monochrome smoky silk hero video */}
      <div className="pf-hero-shader-wrap">
        <HeroVideo />
      </div>

      {/* Desktop-only top-left interactive eye-tracking avatar (no background, fixed anchor) */}
      <InteractiveAvatar />

      {/* Main Centered Hero Stack */}
      <div className="pf-hero-content">
        <h1 className="pf-h1" style={{ maxWidth: 1020, marginBottom: 22 }}>
          {HERO_WORDS.map((word, idx) => (
            <React.Fragment key={`${word}-${idx}`}>
              <span
                className="pf-hero-word"
                style={{ animationDelay: `${100 + idx * 55}ms` }}
              >
                {word}
              </span>
              {idx < HERO_WORDS.length - 1 && ' '}
            </React.Fragment>
          ))}
        </h1>

        <p
          className="pf-subtitle pf-hero-fade"
          style={{
            maxWidth: 620,
            fontSize: 18,
            marginBottom: 34,
            animationDelay: '460ms',
          }}
        >
          I design and build powerful digital experiences, from intuitive web and mobile
          applications to robust backend systems. I turn complex ideas into functional,
          scalable software that solves real-world problems.
        </p>

        <div
          className="pf-hero-fade"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 18,
            animationDelay: '560ms',
          }}
        >
          <a
            href={LINKS.getStarted}
            target="_blank"
            rel="noopener noreferrer"
            className="pf-btn pf-btn-primary pf-btn-hero"
          >
            Get Started Now
          </a>
          <a href="#projects" className="pf-btn pf-btn-secondary pf-btn-hero">
            See Projects
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator Row */}
      <div
        className="pf-scroll-row pf-hero-fade"
        style={{ animationDelay: '680ms' }}
      >
        <span>Scroll down</span>
        <span className="pf-scroll-line" />
        <a
          href="#projects"
          aria-label="Scroll down to see projects"
          className="pf-scroll-chevron"
        >
          <ScrollDownChevronIcon size={20} />
        </a>
        <span className="pf-scroll-line" />
        <span>to see projects</span>
      </div>

      {/* Infinite Client Logo Marquee */}
      <div
        className="pf-hero-fade"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 1120,
          margin: '0 auto',
          padding: '6px 16px 0',
          animationDelay: '780ms',
        }}
      >
        <div className="pf-marquee-mask">
          <div
            className="pf-marquee-track pf-marquee-left"
            style={{ ['--marquee-duration' as string]: '36s' }}
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 88,
                  paddingRight: 88,
                }}
              >
                {marqueeItems.map((logo, idx) => (
                  <div
                    key={`${dup}-${logo.name}-${idx}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <BrandLogoItem logo={logo} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
