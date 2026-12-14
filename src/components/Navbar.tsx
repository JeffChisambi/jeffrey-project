import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import thelmerLogo from '../assets/thelmer-logo.png';

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
            className="pf-mobile-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="pf-mobile-drawer" role="dialog" aria-label="Mobile menu">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="pf-nav-link"
              style={{ fontSize: 16, padding: '4px 0' }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
};
