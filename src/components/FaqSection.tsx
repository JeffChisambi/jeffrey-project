import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_IMAGE, FAQ_ITEMS, FAQ_TAGS } from '../data/content';
import { TargetBadgeIcon } from './Icons';
import { Reveal } from './Reveal';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="pf-section">
      <div className="pf-container">
        <div className="pf-split-faq">
          {/* Sticky Left Column */}
          <div className="pf-sticky-media">
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div className="pf-badge">
                  <TargetBadgeIcon />
                  <span>FAQ&apos;S</span>
                </div>

                <h2 className="pf-h2">Answers</h2>

                <p className="pf-subtitle" style={{ maxWidth: 420 }}>
                  Have questions about my development process, technical expertise, or
                  services? Find answers to some of the most common questions about
                  working with me.
                </p>

                <div
                  className="pf-media-frame"
                  style={{
                    aspectRatio: '16 / 11.5',
                    width: '100%',
                    marginTop: 6,
                  }}
                >
                  <img
                    src={FAQ_IMAGE}
                    alt="design pic"
                    loading="lazy"
                    className="pf-img-mono"
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, marginTop: 4 }}>
                  {FAQ_TAGS.map((tag) => (
                    <span key={tag} className="pf-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <hr className="pf-divider" />

                <div>
                  <button
                    type="button"
                    className="pf-btn pf-btn-primary"
                    onClick={() => window.dispatchEvent(new CustomEvent('pf:orb-contact'))}
                  >
                    Book a Consultation
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 9 Smooth Accordions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delay={idx * 40}>
                  <div className={`pf-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="pf-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => toggle(idx)}
                    >
                      <span>{item.question}</span>
                      <span className="pf-faq-plus" aria-hidden="true">
                        <Plus size={18} strokeWidth={1.6} />
                      </span>
                    </button>

                    <div className="pf-faq-body-wrap">
                      <div className="pf-faq-body-inner">
                        <p className="pf-faq-answer">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
