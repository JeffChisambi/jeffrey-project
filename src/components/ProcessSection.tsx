import React from 'react';
import { Compass, ListChecks, Sparkles } from 'lucide-react';
import { PROCESS_IMAGE, PROCESS_STEPS } from '../data/content';
import { TargetBadgeIcon } from './Icons';
import { Reveal } from './Reveal';

const StepIcon: React.FC<{ type: 'vision' | 'request' | 'deliver' }> = ({ type }) => {
  switch (type) {
    case 'vision':
      return <Compass size={19} strokeWidth={1.5} />;
    case 'request':
      return <ListChecks size={19} strokeWidth={1.5} />;
    case 'deliver':
      return <Sparkles size={19} strokeWidth={1.5} />;
  }
};

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="pf-section">
      <div className="pf-container">
        <div className="pf-split">
          {/* Left Sticky Editorial Image */}
          <div className="pf-sticky-media">
            <Reveal>
              <div
                className="pf-media-frame"
                style={{
                  aspectRatio: '4 / 4.55',
                  maxHeight: 680,
                  width: '100%',
                }}
              >
                <img
                  src={PROCESS_IMAGE}
                  alt="process pic"
                  loading="lazy"
                  className="pf-img-mono"
                />
              </div>
            </Reveal>
          </div>

          {/* Right Header + 3 Process Step Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div className="pf-badge">
                  <TargetBadgeIcon />
                  <span>Development Process</span>
                </div>

                <h2 className="pf-h2">From Concept to Deployment</h2>

                <p className="pf-subtitle" style={{ maxWidth: 480 }}>
                  I follow a structured, collaborative engineering process that transforms
                  ideas into reliable, scalable digital products. Every stage is guided
                  by clear objectives, thoughtful execution, and a commitment to
                  quality.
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
                    Let&apos;s Discuss Your Project
                  </button>
                  <a href="#projects" className="pf-btn pf-btn-secondary">
                    See Projects
                  </a>
                </div>
              </div>
            </Reveal>

            <hr className="pf-divider" />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 80}>
                  <article className="pf-card" style={{ padding: '26px 26px 28px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 18,
                      }}
                    >
                      <span
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 10,
                          background: '#141414',
                          border: '1px solid rgba(255,255,255,0.09)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'rgba(255,255,255,0.88)',
                        }}
                      >
                        <StepIcon type={step.icon} />
                      </span>

                      <span
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 999,
                          background: '#141414',
                          border: '1px solid rgba(255,255,255,0.09)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 13,
                          fontWeight: 500,
                          color: 'rgba(255,255,255,0.72)',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {step.number}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 20,
                        fontWeight: 400,
                        letterSpacing: '-0.02em',
                        color: '#ffffff',
                        marginBottom: 14,
                      }}
                    >
                      {step.title}
                    </h3>

                    <hr className="pf-divider-full" style={{ marginBottom: 14 }} />

                    <p
                      style={{
                        fontSize: 14.5,
                        lineHeight: 1.65,
                        color: 'rgba(255,255,255,0.58)',
                      }}
                    >
                      {step.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
