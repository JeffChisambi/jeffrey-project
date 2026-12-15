import React, { useEffect, useRef } from 'react';

interface HeroVideoProps {
  opacity?: number;
  className?: string;
}

export const HeroVideo: React.FC<HeroVideoProps> = ({
  opacity = 1,
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      // Autoplay fallback is handled gracefully by the poster frame
    });
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster="/hero-silk-poster.jpg"
      aria-hidden="true"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center center',
        display: 'block',
        opacity,
        pointerEvents: 'none',
      }}
    >
      <source src="/hero-silk.mp4" type="video/mp4" />
    </video>
  );
};
