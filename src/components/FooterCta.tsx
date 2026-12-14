import React from 'react';
import { Dribbble, Instagram, Mail, Twitter } from 'lucide-react';
import { LINKS } from '../data/content';
import { PortfoliteLogoIcon } from './Icons';
import { Reveal } from './Reveal';
import { SilkShader } from './SilkShader';

export const FooterCta: React.FC = () => {
  return (
    <footer id="contact" className="pf-section" style={{ paddingBottom: 0 }}>
      <div className="pf-container">
        <Reveal>
          <div className="pf-cta-banner">
            {/* Subtle matching liquid silk backdrop */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: 0.65,
                pointerEvents: 'none',
              }}
            >
              <SilkShader intensity={0.72} />
            </div>

            {/* Dark vignette over shader */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(80% 75% at 50% 45%, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.86) 100%)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                maxWidth: 700,
              }}
            >
              <div className="pf-badge" style={{ marginBottom: 24 }}>
                <span className="pf-badge-dot-live" />
                <span>Available For Work</span>
              </div>

              <h2
                className="pf-h2"
                style={{
                  fontSize: 'clamp(32px, 4.4vw, 54px)',
                  lineHeight: 1.12,
                  marginBottom: 28,
                }}
              >
                Curious about what we can create together? Let&apos;s bring something
                extraordinary to life!
              </h2>

              <a
                href={LINKS.bookCall}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-btn pf-btn-primary"
                style={{ marginBottom: 34 }}
              >
                Book a Free Call
              </a>

              {/* Social Icons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-social-btn"
                  aria-label="X (Twitter)"
                >
                  <Twitter size={16} strokeWidth={1.6} />
                </a>
                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-social-btn"
                  aria-label="Instagram"
                >
                  <Instagram size={16} strokeWidth={1.6} />
                </a>
                <a
                  href="https://dribbble.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-social-btn"
                  aria-label="Dribbble"
                >
                  <Dribbble size={16} strokeWidth={1.6} />
                </a>
                <a
                  href={LINKS.email}
                  className="pf-social-btn"
                  aria-label="Email hello@framebase.design"
                >
                  <Mail size={16} strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Minimal Footer Bottom Bar */}
        <div className="pf-footer-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <a href="#top" className="pf-brand" style={{ fontSize: 16 }}>
              <PortfoliteLogoIcon size={17} />
              <span>Portfolite</span>
            </a>
            <a
              href={LINKS.email}
              className="pf-nav-link"
              style={{ fontSize: 13.5 }}
            >
              hello@framebase.design
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <a href="#services" className="pf-nav-link" style={{ fontSize: 13.5 }}>
              Services
            </a>
            <a href="#projects" className="pf-nav-link" style={{ fontSize: 13.5 }}>
              Projects
            </a>
            <a href="#reviews" className="pf-nav-link" style={{ fontSize: 13.5 }}>
              Testimonials
            </a>
            <a href="#faq" className="pf-nav-link" style={{ fontSize: 13.5 }}>
              FAQ
            </a>
          </div>

          <span>All rights reserved, © 2025</span>
        </div>
      </div>
    </footer>
  );
};
