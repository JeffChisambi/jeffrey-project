import React from 'react';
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

export const ScrollDownChevronIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 1024 1024"
    fill="currentColor"
    style={{ verticalAlign: 'middle', overflow: 'hidden', display: 'block' }}
    aria-hidden="true"
  >
    <path d="M804.864 324.864a38.336 38.336 0 1 1 54.272 54.272l-320 320a38.336 38.336 0 0 1-54.272 0l-320-320a38.336 38.336 0 1 1 54.272-54.272L512 617.728l292.864-292.864z" />
  </svg>
);

export const BrandLogoItem: React.FC<{ logo: BrandLogo }> = ({ logo }) => {
  return (
    <img
      src={logo.src}
      alt={logo.name}
      loading="eager"
      style={{
        height: logo.displayHeight,
        width: 'auto',
        opacity: 0.78,
        objectFit: 'contain',
        userSelect: 'none',
      }}
    />
  );
};
