import React, { useState } from 'react';
import { BrandLogo } from '../data/content';

export const PortfoliteLogoIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="2.5" y="2.5" width="8.5" height="8.5" rx="2.4" fill="currentColor" />
    <rect x="13" y="2.5" width="8.5" height="8.5" rx="2.4" fill="currentColor" fillOpacity="0.82" />
    <rect x="2.5" y="13" width="8.5" height="8.5" rx="2.4" fill="currentColor" fillOpacity="0.82" />
    <rect x="13" y="13" width="8.5" height="8.5" rx="2.4" fill="currentColor" />
  </svg>
);

export const TargetBadgeIcon: React.FC = () => (
  <svg
    className="pf-target-icon"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.72" />
    <circle cx="8" cy="8" r="2.2" fill="currentColor" />
  </svg>
);

export const SparkleOutlineIcon: React.FC<{ size?: number }> = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M10 2.5L11.75 7.75L17 9.5L11.75 11.25L10 16.5L8.25 11.25L3 9.5L8.25 7.75L10 2.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M15.8 3.2L16.35 4.85L18 5.4L16.35 5.95L15.8 7.6L15.25 5.95L13.6 5.4L15.25 4.85L15.8 3.2Z"
      fill="currentColor"
      fillOpacity="0.75"
    />
  </svg>
);

export const ArrowUpRightIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const FallbackBrandSvg: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'Opal':
      return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 18, fontWeight: 500, letterSpacing: '-0.02em', color: 'rgba(255,255,255,0.68)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          Opal
        </span>
      );
    case 'Dune':
      return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 18, fontWeight: 500, letterSpacing: '-0.02em', color: 'rgba(255,255,255,0.68)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M4 16C7 9 13 6 19 8C17 15 12 18 4 16Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          </svg>
          Dune
        </span>
      );
    case 'Oasis':
      return (
        <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: 20, fontWeight: 500, letterSpacing: '-0.03em', color: 'rgba(255,255,255,0.68)' }}>
          Oasis
        </span>
      );
    case 'Asterisk':
      return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 18, fontWeight: 400, letterSpacing: '-0.02em', color: 'rgba(255,255,255,0.68)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 3V21M3 12H21M5.6 5.6L18.4 18.4M18.4 5.6L5.6 18.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          Asterisk
        </span>
      );
    default:
      return (
        <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: 18, fontWeight: 500, letterSpacing: '-0.02em', textDecoration: 'underline', textUnderlineOffset: 4, color: 'rgba(255,255,255,0.68)' }}>
          Eooks
        </span>
      );
  }
};

export const BrandLogoItem: React.FC<{ logo: BrandLogo }> = ({ logo }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <FallbackBrandSvg name={logo.name} />;
  }

  return (
    <img
      src={logo.src}
      alt={logo.name}
      width={logo.width}
      height={logo.height}
      onError={() => setFailed(true)}
      style={{
        height: 22,
        width: 'auto',
        opacity: 0.72,
        filter: 'brightness(0) invert(1)',
        objectFit: 'contain',
      }}
    />
  );
};
