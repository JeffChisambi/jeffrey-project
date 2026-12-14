import React from 'react';
import {
  ArrowLeftRight,
  Box,
  Command,
  Crop,
  Eye,
  Gauge,
  Globe,
  Image,
  Layers,
  LayoutPanelTop,
  PenTool,
  Presentation,
  Share2,
  Shapes,
  Sparkles,
} from 'lucide-react';
import {
  LINKS,
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
  SERVICE_CARDS,
  SERVICE_TAGS,
  SERVICES_IMAGE,
} from '../data/content';
import { TargetBadgeIcon } from './Icons';
import { Reveal } from './Reveal';

const ServiceCardIcon: React.FC<{ type: 'crop' | 'command' | 'box' | 'layout' }> = ({
  type,
}) => {
  switch (type) {
    case 'crop':
      return <Crop size={20} strokeWidth={1.6} />;
    case 'command':
      return <Command size={20} strokeWidth={1.6} />;
    case 'box':
      return <Box size={20} strokeWidth={1.6} />;
    case 'layout':
      return <LayoutPanelTop size={20} strokeWidth={1.6} />;
  }
};

const MarqueeChipIcon: React.FC<{ icon: string }> = ({ icon }) => {
  const props = { size: 14, strokeWidth: 1.5, style: { opacity: 0.72, flexShrink: 0 } };
  switch (icon) {
    case 'presentation':
      return <Presentation {...props} />;
    case 'pen':
      return <PenTool {...props} />;
    case 'image':
      return <Image {...props} />;
    case 'arrows':
      return <ArrowLeftRight {...props} />;
    case 'box':
      return <Box {...props} />;
    case 'sparkle':
      return <Sparkles {...props} />;
    case 'gauge':
      return <Gauge {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'share':
      return <Share2 {...props} />;
    case 'shapes':
      return <Shapes {...props} />;
    case 'eye':
      return <Eye {...props} />;
    default:
      return <Layers {...props} />;
  }
};

export const ServicesSection: React.FC = () => {
  const row1Repeated = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2Repeated = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <section id="services" className="pf-section">
      <div className="pf-container">
        {/* Top 2-Column Row (Exact match to official Services screenshot) */}
        <div className="pf-split" style={{ alignItems: 'center', marginBottom: 42 }}>
          <Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="pf-badge">
                <TargetBadgeIcon />
                <span>Design services</span>
              </div>

              <h2 className="pf-h2">Services</h2>

              <p className="pf-subtitle" style={{ maxWidth: 460 }}>
                Helping businesses standout with brand identity packaging that
                captivates and converts effectively.
              </p>

              {/* 5 Skill Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
                {SERVICE_TAGS.map((tag) => (
                  <span key={tag} className="pf-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <hr className="pf-divider" style={{ margin: '6px 0' }} />

              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href={LINKS.bookCall}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-btn pf-btn-primary"
                >
                  Book a Free Call
                </a>
                <a href="#projects" className="pf-btn pf-btn-secondary">
                  See Projects
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div
              className="pf-media-frame"
              style={{
                aspectRatio: '16 / 12.2',
                maxHeight: 430,
                width: '100%',
              }}
            >
              <img
                src={SERVICES_IMAGE}
                alt="design pic"
                loading="lazy"
                className="pf-img-mono"
              />
            </div>
          </Reveal>
        </div>

        {/* 2x2 Service Feature Cards Grid */}
        <div className="pf-services-grid" style={{ marginBottom: 38 }}>
          {SERVICE_CARDS.map((card, idx) => (
            <Reveal key={card.id} delay={(idx % 2) * 80}>
              <article
                className="pf-card"
                style={{
                  padding: '28px 28px 30px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: 18,
                  }}
                >
                  <span style={{ color: '#ffffff', display: 'inline-flex' }}>
                    <ServiceCardIcon type={card.icon} />
                  </span>
                  <h4
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 20,
                      fontWeight: 500,
                      letterSpacing: '-0.02em',
                      color: '#ffffff',
                    }}
                  >
                    {card.title}
                  </h4>
                </div>

                <hr className="pf-divider-full" style={{ marginBottom: 18 }} />

                <p
                  style={{
                    fontSize: 14.5,
                    lineHeight: 1.65,
                    color: 'rgba(255,255,255,0.58)',
                  }}
                >
                  {card.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Opposing Dual-Row Infinite Service Tag Marquee */}
        <Reveal delay={100}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 12 }}>
            {/* Row 1 — scrolls left */}
            <div className="pf-marquee-mask">
              <div
                className="pf-marquee-track pf-marquee-left pf-marquee-pause"
                style={{ ['--marquee-duration' as string]: '34s' }}
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    style={{ display: 'flex', alignItems: 'center', gap: 12, paddingRight: 12 }}
                  >
                    {row1Repeated.map((item, idx) => (
                      <span
                        key={`${dup}-r1-${idx}`}
                        className="pf-chip"
                        style={{ borderRadius: 9999, padding: '10px 18px' }}
                      >
                        <MarqueeChipIcon icon={item.icon} />
                        <span>{item.label}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 — scrolls right */}
            <div className="pf-marquee-mask">
              <div
                className="pf-marquee-track pf-marquee-right pf-marquee-pause"
                style={{ ['--marquee-duration' as string]: '38s' }}
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    style={{ display: 'flex', alignItems: 'center', gap: 12, paddingRight: 12 }}
                  >
                    {row2Repeated.map((item, idx) => (
                      <span
                        key={`${dup}-r2-${idx}`}
                        className="pf-chip"
                        style={{ borderRadius: 9999, padding: '10px 18px' }}
                      >
                        <MarqueeChipIcon icon={item.icon} />
                        <span>{item.label}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
