import React from 'react';
import { BRAND_LOGOS, LINKS } from '../data/content';
import { BrandLogoItem } from './Icons';
import { SilkShader } from './SilkShader';

const LINE_1 = ['Branding', 'that', 'you'];
const LINE_2 = ['need', 'Indeed'];

export const Hero: React.FC = () => {
  // Repeat logos 4x in each half for an ultra-smooth seamless marquee on ultra-wide screens
  const marqueeItems = [...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <section id="top" className="pf-hero">
      {/* Live WebGL monochrome flowing silk/smoke shader */}
      <div className="pf-hero-shader-wrap">
        <SilkShader intensity={1.08} />
      </div>

      {/* Main Centered Hero Stack */}
      <div className="pf-hero-content">
        <div className="pf-badge pf-hero-fade" style={{ animationDelay: '60ms', marginBottom: 28 }}>
          <span className="pf-badge-dot" />
          <span>Crafting Unique Brand Identities</span>
        </div>

        <h1 className="pf-h1" style={{ maxWidth: 820, marginBottom: 24 }}>
          <span style={{ display: 'block' }}>
            {LINE_1.map((word, idx) => (
              <React.Fragment key={word}>
                <span
                  className="pf-hero-word"
                  style={{ animationDelay: `${130 + idx * 75}ms` }}
                >
                  {word}
                </span>
                {idx < LINE_1.length - 1 && ' '}
              </React.Fragment>
            ))}
          </span>
          <span style={{ display: 'block' }}>
            {LINE_2.map((word, idx) => (
              <React.Fragment key={word}>
                <span
                  className="pf-hero-word"
                  style={{ animationDelay: `${360 + idx * 80}ms` }}
                >
                  {word}
                </span>
                {idx < LINE_2.length - 1 && ' '}
              </React.Fragment>
            ))}
          </span>
        </h1>

        <p
          className="pf-subtitle pf-hero-fade"
          style={{
            maxWidth: 505,
            marginBottom: 34,
            animationDelay: '460ms',
          }}
        >
          Elevate your brand with custom identity and package design. Showcase your
          story through bold visuals and strategic design solutions.
        </p>

        <div
          className="pf-hero-fade"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 14,
            animationDelay: '560ms',
          }}
        >
          <a
            href={LINKS.getStarted}
            target="_blank"
            rel="noopener noreferrer"
            className="pf-btn pf-btn-primary"
          >
            Get Started Now
          </a>
          <a href="#projects" className="pf-btn pf-btn-secondary">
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
        <a href="#projects" aria-label="Scroll down to see projects" className="pf-mouse-icon">
          <span className="pf-mouse-wheel" />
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
          maxWidth: 1020,
          margin: '0 auto',
          padding: '8px 16px 0',
          animationDelay: '780ms',
        }}
      >
        <div className="pf-marquee-mask">
          <div
            className="pf-marquee-track pf-marquee-left"
            style={{ ['--marquee-duration' as string]: '34s' }}
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 64,
                  paddingRight: 64,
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
