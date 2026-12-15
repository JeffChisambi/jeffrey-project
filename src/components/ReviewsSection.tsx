import React, { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  REVIEWS_HERO_IMAGE,
  STATS,
} from '../data/content';
import { TargetBadgeIcon } from './Icons';
import { Reveal } from './Reveal';

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({
  target,
  suffix,
}) => {
  const [count, setCount] = useState(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1100;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <h3
      ref={elRef}
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(44px, 4.8vw, 64px)',
        fontWeight: 400,
        letterSpacing: '-0.035em',
        lineHeight: 1.04,
        color: '#ffffff',
        marginBottom: 10,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {count}
      {suffix}
    </h3>
  );
};

export const ReviewsSection: React.FC = () => {
  const reviewsRepeated = [...CLIENT_REVIEWS, ...CLIENT_REVIEWS];

  return (
    <section id="reviews" className="pf-section">
      <div className="pf-container">
        {/* Top 2-Column Reviews Intro */}
        <div className="pf-split" style={{ alignItems: 'center', marginBottom: 48 }}>
          <Reveal>
            <div
              className="pf-media-frame"
              style={{
                aspectRatio: '16 / 11.4',
                maxHeight: 480,
                width: '100%',
              }}
            >
              <img
                src={REVIEWS_HERO_IMAGE}
                alt="client pic"
                loading="lazy"
                className="pf-img-mono"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="pf-badge">
                <TargetBadgeIcon />
                <span>Reviews</span>
              </div>

              <h2 className="pf-h2">Client Reviews</h2>

              <p className="pf-subtitle" style={{ maxWidth: 460 }}>
                Real feedback from clients who trusted my design expertise to elevate
                their brands successfully.
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                  marginTop: 6,
                }}
              >
                <button
                  type="button"
                  className="pf-btn pf-btn-primary"
                  onClick={() => window.dispatchEvent(new CustomEvent('pf:orb-contact'))}
                >
                  Book a Free Call
                </button>
                <a href="#services" className="pf-btn pf-btn-secondary">
                  See Services
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Infinite Horizontal Client Reviews Marquee */}
        <Reveal delay={80}>
          <div className="pf-marquee-mask" style={{ marginBottom: 40 }}>
            <div
              className="pf-marquee-track pf-marquee-left pf-marquee-pause"
              style={{ ['--marquee-duration' as string]: '48s' }}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  style={{
                    display: 'flex',
                    alignItems: 'stretch',
                    gap: 18,
                    paddingRight: 18,
                  }}
                >
                  {reviewsRepeated.map((review, idx) => (
                    <article
                      key={`${dup}-${review.name}-${idx}`}
                      className="pf-card"
                      style={{
                        width: 420,
                        flexShrink: 0,
                        padding: 28,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 20,
                      }}
                    >
                      <div>
                        {/* Author Header */}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 14,
                            marginBottom: 20,
                          }}
                        >
                          <div
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: 12,
                              overflow: 'hidden',
                              border: '1px solid rgba(255,255,255,0.1)',
                              background: '#161616',
                              flexShrink: 0,
                            }}
                          >
                            <img
                              src={review.avatar}
                              alt="client pic"
                              loading="lazy"
                              className="pf-img-mono"
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                              }}
                            />
                          </div>

                          <div>
                            <h3
                              style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 17.5,
                                fontWeight: 500,
                                letterSpacing: '-0.015em',
                                color: '#ffffff',
                                marginBottom: 2,
                              }}
                            >
                              {review.name}
                            </h3>
                            <p
                              style={{
                                fontSize: 13,
                                color: 'rgba(255,255,255,0.48)',
                              }}
                            >
                              {review.role}
                            </p>
                          </div>
                        </div>

                        <hr className="pf-divider-full" style={{ marginBottom: 18 }} />

                        {/* Quote */}
                        <p
                          style={{
                            fontSize: 14.5,
                            lineHeight: 1.68,
                            color: 'rgba(255,255,255,0.68)',
                          }}
                        >
                          {review.quote}
                        </p>
                      </div>

                      {/* Rating Row */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          paddingTop: 4,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 14,
                            fontWeight: 500,
                            color: '#ffffff',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {review.rating}
                        </span>
                        <div style={{ display: 'inline-flex', gap: 3 }}>
                          {[0, 1, 2, 3, 4].map((starIdx) => (
                            <Star
                              key={starIdx}
                              size={13}
                              fill="#ffffff"
                              color="#ffffff"
                              style={{ opacity: 0.9 }}
                            />
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 3-Column Metrics Bar */}
        <Reveal delay={120}>
          <div className="pf-stats-bar">
            {STATS.map((stat) => (
              <div key={stat.label} className="pf-stat-cell">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.54)' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
