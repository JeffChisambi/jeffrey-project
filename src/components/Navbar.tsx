import React, { useEffect, useRef, useState } from 'react';
import thelmerLogo from '../assets/thelmer-logo.png';
import { ArrowUpRightIcon } from './Icons';

const NAV_ITEMS = [
  { num: '01', label: 'Services', href: '#services' },
  { num: '02', label: 'Projects', href: '#projects' },
  { num: '03', label: 'Testimonials', href: '#reviews' },
  { num: '04', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll & support Escape / desktop resize auto-close
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    // Swipe right to dismiss sidebar naturally on mobile
    if (endX - touchStartX.current > 56) {
      setMenuOpen(false);
    }
    touchStartX.current = null;
  };

  return (
    <>
      <header className={`pf-navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="pf-navbar-inner">
          <a href="#top" className="pf-brand" aria-label="Thelmer Home">
            <img
              src={thelmerLogo}
              alt="Thelmer"
              style={{ height: 52, width: 'auto', display: 'block' }}
            />
          </a>

          <nav className="pf-nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.label} href={item.href} className="pf-nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className={`pf-mobile-toggle${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="pf-mobile-sidebar"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="pf-burger" aria-hidden="true">
              <span className="pf-burger-line pf-burger-top" />
              <span className="pf-burger-line pf-burger-bottom" />
            </span>
          </button>
        </div>
      </header>

      {/* Frosted Backdrop Scrim */}
      <div
        className={`pf-mobile-backdrop${menuOpen ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      {/* Animated Slide-In Glass Mobile Sidebar */}
      <aside
        id="pf-mobile-sidebar"
        className={`pf-mobile-drawer${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal={menuOpen}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="pf-mobile-drawer-head">
          <span className="pf-mobile-drawer-eyebrow">Navigation</span>
          <button
            type="button"
            className="pf-mobile-close"
            aria-label="Close navigation menu"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <span className="pf-burger is-x" aria-hidden="true">
              <span className="pf-burger-line pf-burger-top" />
              <span className="pf-burger-line pf-burger-bottom" />
            </span>
          </button>
        </div>

        <nav className="pf-mobile-drawer-nav" aria-label="Mobile Links">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              className="pf-mobile-drawer-link"
              style={{ ['--stagger-i' as string]: idx }}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span className="pf-mobile-link-left">
                <span className="pf-mobile-link-num">{item.num}</span>
                <span className="pf-mobile-link-label">{item.label}</span>
              </span>
              <span className="pf-mobile-link-arrow" aria-hidden="true">
                <ArrowUpRightIcon size={15} />
              </span>
            </a>
          ))}
        </nav>

        <div className="pf-mobile-drawer-footer">
          <div className="pf-mobile-drawer-status">
            <span className="pf-badge-dot-live" />
            <span>Available for new projects</span>
          </div>
          <button
            type="button"
            className="pf-btn pf-btn-primary"
            style={{ width: '100%' }}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              setMenuOpen(false);
              window.setTimeout(() => {
                window.dispatchEvent(new CustomEvent('pf:orb-contact'));
              }, 180);
            }}
          >
            Book a Free Call
          </button>
        </div>
      </aside>
    </>
  );
};
