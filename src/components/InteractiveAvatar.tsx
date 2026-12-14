import React, { useCallback, useEffect, useRef, useState } from 'react';
import { LINKS } from '../data/content';

type Mood = 'neutral' | 'happy' | 'excited' | 'curious' | 'surprised' | 'sleepy' | 'wink' | 'starry';

interface QuickTip {
  text: string;
  mood: Mood;
}

const CLICK_QUIPS: QuickTip[] = [
  { text: 'Hey! Exploring the portfolio?', mood: 'happy' },
  { text: 'Every detail crafted to stand out.', mood: 'wink' },
  { text: 'Hover any case study to see it in color.', mood: 'curious' },
  { text: 'Available for work — let’s build!', mood: 'starry' },
];

const MOOD_CYCLE: { id: Mood; label: string }[] = [
  { id: 'neutral', label: 'Chill' },
  { id: 'happy', label: 'Happy' },
  { id: 'wink', label: 'Wink' },
  { id: 'curious', label: 'Curious' },
  { id: 'starry', label: 'Spark' },
];

const SPHERE_CX = 60;
const SPHERE_CY = 60;
const SPHERE_R = 54;
const EYE_BASE_SEP = 0.28; // radians from center meridian

function projectFeature(yaw: number, pitch: number, offsetTheta: number, offsetPhi = 0) {
  const theta = yaw + offsetTheta;
  const phi = pitch + offsetPhi;
  const nx = Math.sin(theta) * Math.cos(phi);
  const ny = Math.sin(phi);
  const sx = SPHERE_CX + nx * SPHERE_R * 0.92;
  const sy = SPHERE_CY + ny * SPHERE_R * 0.92;
  const scaleX = Math.max(0.42, Math.cos(theta));
  const scaleY = Math.max(0.68, Math.cos(phi));
  const tiltDeg = Math.sin(theta) * Math.sin(phi) * 76;
  return { sx, sy, scaleX, scaleY, tiltDeg };
}

function isBookOrDiscussCta(el: HTMLElement | null): boolean {
  if (!el) return false;
  const interactive = el.closest('a, button') as HTMLAnchorElement | HTMLButtonElement | null;
  if (!interactive) return false;
  if (interactive instanceof HTMLAnchorElement && interactive.href === LINKS.bookCall) {
    return true;
  }
  const text = (interactive.textContent || '').trim();
  return /book\s+(a\s+)?(free\s+)?(call|consultation)|let['’]?s\s+discuss/i.test(text);
}

export const InteractiveAvatar: React.FC = () => {
  const anchorRef = useRef<HTMLDivElement>(null);
  const leftEyeRef = useRef<SVGGElement>(null);
  const rightEyeRef = useRef<SVGGElement>(null);
  const mouthRef = useRef<SVGGElement>(null);
  const lightGradRef = useRef<SVGRadialGradientElement>(null);
  const orbBodyRef = useRef<HTMLButtonElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [quipIdx, setQuipIdx] = useState(0);
  const [pinnedMood, setPinnedMood] = useState<Mood | null>(null);
  const [activeMood, setActiveMood] = useState<Mood>('neutral');
  const [isBlinking, setIsBlinking] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isBooped, setIsBooped] = useState(false);
  const [isOrbHovered, setIsOrbHovered] = useState(false);

  // Refs read inside RAF loop without re-binding listeners
  const moodOverrideRef = useRef<Mood | null>(null);
  const hoveredOrbRef = useRef(false);
  const blinkTimerRef = useRef<number>(0);
  const idleTimerRef = useRef<number>(0);
  const surpriseTimerRef = useRef<number>(0);
  const boopTimerRef = useRef<number>(0);
  const spinTimerRef = useRef<number>(0);

  useEffect(() => {
    moodOverrideRef.current = pinnedMood;
    if (pinnedMood) {
      setActiveMood(pinnedMood);
    } else if (!hoveredOrbRef.current) {
      setActiveMood('neutral');
    }
  }, [pinnedMood]);

  // Autonomous organic blinking (single & occasional double blink)
  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!desktopQuery.matches || reducedMotion.matches) return;

    let unmounted = false;

    const scheduleBlink = () => {
      const wait = 2800 + Math.random() * 3600;
      blinkTimerRef.current = window.setTimeout(() => {
        if (unmounted) return;
        setIsBlinking(true);
        window.setTimeout(() => {
          if (unmounted) return;
          setIsBlinking(false);
          // 22% chance of a natural double-blink
          if (Math.random() < 0.22) {
            window.setTimeout(() => {
              if (unmounted) return;
              setIsBlinking(true);
              window.setTimeout(() => {
                if (!unmounted) setIsBlinking(false);
              }, 115);
            }, 120);
          }
          scheduleBlink();
        }, 135);
      }, wait);
    };

    scheduleBlink();
    return () => {
      unmounted = true;
      window.clearTimeout(blinkTimerRef.current);
    };
  }, []);

  // Main 3D spherical spring-physics gaze + context reaction + velocity + scroll reaction
  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!desktopQuery.matches || reducedMotion.matches) return;

    // Initial pose looks warmly slightly up-right like the reference image
    const target = { yaw: 0.26, pitch: -0.14 };
    const current = { yaw: 0.26, pitch: -0.14 };
    const vel = { yaw: 0, pitch: 0 };

    let lastMouseX = 0;
    let lastMouseY = 0;
    let lastMouseT = performance.now();
    let lastScrollY = window.scrollY;
    let rafId = 0;
    let isSleepy = false;
    let contextMood: Mood = 'neutral';

    const syncMood = () => {
      if (contextMood === 'excited') {
        setActiveMood('excited');
        return;
      }
      if (moodOverrideRef.current) {
        setActiveMood(moodOverrideRef.current);
        return;
      }
      if (hoveredOrbRef.current) {
        setActiveMood('happy');
        return;
      }
      if (isSleepy) {
        setActiveMood('sleepy');
        return;
      }
      setActiveMood(contextMood);
    };

    const applyProjection = (yaw: number, pitch: number) => {
      const l = projectFeature(yaw, pitch, -EYE_BASE_SEP);
      const r = projectFeature(yaw, pitch, EYE_BASE_SEP);
      const m = projectFeature(yaw, pitch, 0, 0.34);

      if (leftEyeRef.current) {
        leftEyeRef.current.setAttribute(
          'transform',
          `translate(${l.sx.toFixed(2)} ${l.sy.toFixed(2)}) rotate(${l.tiltDeg.toFixed(2)}) scale(${l.scaleX.toFixed(3)} ${l.scaleY.toFixed(3)})`
        );
      }
      if (rightEyeRef.current) {
        rightEyeRef.current.setAttribute(
          'transform',
          `translate(${r.sx.toFixed(2)} ${r.sy.toFixed(2)}) rotate(${r.tiltDeg.toFixed(2)}) scale(${r.scaleX.toFixed(3)} ${r.scaleY.toFixed(3)})`
        );
      }
      if (mouthRef.current) {
        mouthRef.current.setAttribute(
          'transform',
          `translate(${m.sx.toFixed(2)} ${m.sy.toFixed(2)}) rotate(${m.tiltDeg.toFixed(2)}) scale(${m.scaleX.toFixed(3)} ${m.scaleY.toFixed(3)})`
        );
      }
      // Subtle dynamic 3D studio light highlight shifting with head gaze
      if (lightGradRef.current) {
        const fx = 38 + yaw * 24;
        const fy = 34 + pitch * 24;
        lightGradRef.current.setAttribute('fx', `${fx.toFixed(1)}%`);
        lightGradRef.current.setAttribute('fy', `${fy.toFixed(1)}%`);
      }
    };

    applyProjection(current.yaw, current.pitch);

    const tick = () => {
      // Smooth spring-damper physics for organic Pixar-like feel
      const stiffness = 0.14;
      const damping = 0.72;

      vel.yaw = (vel.yaw + (target.yaw - current.yaw) * stiffness) * damping;
      vel.pitch = (vel.pitch + (target.pitch - current.pitch) * stiffness) * damping;
      current.yaw += vel.yaw;
      current.pitch += vel.pitch;

      applyProjection(current.yaw, current.pitch);

      const settled =
        Math.abs(target.yaw - current.yaw) < 0.0008 &&
        Math.abs(target.pitch - current.pitch) < 0.0008 &&
        Math.abs(vel.yaw) < 0.0008 &&
        Math.abs(vel.pitch) < 0.0008;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const resetIdleTimer = () => {
      if (isSleepy) {
        isSleepy = false;
        syncMood();
      }
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        if (!hoveredOrbRef.current && !moodOverrideRef.current) {
          isSleepy = true;
          target.yaw = 0.06;
          target.pitch = 0.14;
          scheduleTick();
          syncMood();
        }
      }, 12000);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!desktopQuery.matches) return;
      const el = anchorRef.current;
      if (!el) return;

      resetIdleTimer();

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist > 0.5) {
        const reach = Math.tanh(dist / 280);
        target.yaw = (dx / dist) * 0.54 * reach;
        target.pitch = (dy / dist) * 0.42 * reach;
        scheduleTick();
      }

      // Context-aware reactions when hovering Book a Call / Let's Discuss Your Project
      const elTarget = e.target as HTMLElement | null;
      if (isBookOrDiscussCta(elTarget)) {
        if (contextMood !== 'excited') {
          contextMood = 'excited';
          syncMood();
        }
        return;
      }
      if (contextMood === 'excited') {
        contextMood = 'neutral';
        syncMood();
      }

      // Fast cursor whip -> brief surprised O-eyes reaction
      const now = performance.now();
      const dt = Math.max(8, now - lastMouseT);
      const speed = Math.hypot(e.clientX - lastMouseX, e.clientY - lastMouseY) / dt; // px/ms
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      lastMouseT = now;

      if (speed > 3.2 && !moodOverrideRef.current && !hoveredOrbRef.current) {
        contextMood = 'surprised';
        syncMood();
        window.clearTimeout(surpriseTimerRef.current);
        surpriseTimerRef.current = window.setTimeout(() => {
          contextMood = 'neutral';
          syncMood();
        }, 520);
        return;
      }

      // Context-aware reactions when hovering other CTAs or case study tiles
      if (elTarget && !moodOverrideRef.current && !hoveredOrbRef.current) {
        if (elTarget.closest('.pf-btn')) {
          if (contextMood !== 'happy') {
            contextMood = 'happy';
            syncMood();
          }
        } else if (elTarget.closest('.pf-project-tile')) {
          if (contextMood !== 'curious') {
            contextMood = 'curious';
            syncMood();
          }
        } else if (contextMood !== 'neutral' && contextMood !== 'surprised') {
          contextMood = 'neutral';
          syncMood();
        }
      }
    };

    const onMouseLeave = () => {
      target.yaw = 0.22;
      target.pitch = -0.1;
      contextMood = 'neutral';
      scheduleTick();
      syncMood();
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (Math.abs(dy) > 4) {
        target.pitch = Math.max(-0.36, Math.min(0.36, target.pitch + Math.sign(dy) * 0.08));
        scheduleTick();
      }
    };

    resetIdleTimer();
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(idleTimerRef.current);
      window.clearTimeout(surpriseTimerRef.current);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Dismiss quick-action glass bubble on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (anchorRef.current && !anchorRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [menuOpen]);

  const triggerBoop = useCallback(() => {
    setIsBooped(false);
    window.clearTimeout(boopTimerRef.current);
    window.requestAnimationFrame(() => {
      setIsBooped(true);
      boopTimerRef.current = window.setTimeout(() => setIsBooped(false), 420);
    });
  }, []);

  const handleOrbClick = () => {
    triggerBoop();
    if (!menuOpen) {
      setMenuOpen(true);
      const next = (quipIdx + 1) % CLICK_QUIPS.length;
      setQuipIdx(next);
    } else {
      const next = (quipIdx + 1) % CLICK_QUIPS.length;
      setQuipIdx(next);
      setPinnedMood(CLICK_QUIPS[next].mood);
    }
  };

  const handleOrbDoubleClick = () => {
    setIsSpinning(true);
    setPinnedMood('wink');
    window.clearTimeout(spinTimerRef.current);
    spinTimerRef.current = window.setTimeout(() => {
      setIsSpinning(false);
    }, 650);
  };

  const handleOrbEnter = () => {
    hoveredOrbRef.current = true;
    setIsOrbHovered(true);
    if (!moodOverrideRef.current) setActiveMood('happy');
  };

  const handleOrbLeave = () => {
    hoveredOrbRef.current = false;
    setIsOrbHovered(false);
    if (!moodOverrideRef.current) setActiveMood('neutral');
  };

  const renderEyeShape = (side: -1 | 1) => {
    if (isBlinking) {
      return <rect x="-8" y="-1.6" width="16" height="3.2" rx="1.6" fill="#050505" />;
    }

    switch (activeMood) {
      case 'happy':
      case 'excited':
        // Cute curved happy pill arcs (^ ^)
        return (
          <path
            d="M -7.5 4 C -5.5 -6.5, 5.5 -6.5, 7.5 4"
            fill="none"
            stroke="#050505"
            strokeWidth="5.4"
            strokeLinecap="round"
          />
        );
      case 'wink':
        if (side === 1) {
          return (
            <path
              d="M -7.5 2 C -4 -4.5, 4 -4.5, 7.5 2"
              fill="none"
              stroke="#050505"
              strokeWidth="5.2"
              strokeLinecap="round"
            />
          );
        }
        return <rect x="-7.2" y="-14.5" width="14.4" height="29" rx="7.2" fill="#050505" />;
      case 'curious':
        // Subtle expressive asymmetric pill scale
        if (side === -1) {
          return <rect x="-7.6" y="-15.5" width="15.2" height="31" rx="7.6" fill="#050505" />;
        }
        return <rect x="-6.8" y="-10.5" width="13.6" height="21" rx="6.8" fill="#050505" />;
      case 'surprised':
        return <circle cx="0" cy="0" r="9.4" fill="#050505" />;
      case 'sleepy':
        return <rect x="-8.2" y="-2.8" width="16.4" height="5.6" rx="2.8" fill="#050505" />;
      case 'starry':
        return (
          <>
            <rect x="-7.4" y="-14.5" width="14.8" height="29" rx="7.4" fill="#050505" />
            <circle cx="2.4" cy="-5.2" r="2.7" fill="#ffffff" />
            <circle cx="-2.1" cy="4.2" r="1.3" fill="rgba(255,255,255,0.75)" />
          </>
        );
      case 'neutral':
      default:
        // Exact iconic vertical rounded capsule pills from the reference image
        return <rect x="-7.2" y="-14.8" width="14.4" height="29.6" rx="7.2" fill="#050505" />;
    }
  };

  const currentQuip = CLICK_QUIPS[quipIdx];
  const isSparkling = activeMood === 'excited';

  return (
    <div ref={anchorRef} className="pf-desktop-avatar">
      <div className="pf-orb-wrap">
        <button
          ref={orbBodyRef}
          type="button"
          className={`pf-orb-btn${isBooped ? ' is-booped' : ''}${isSpinning ? ' is-spinning' : ''}${isSparkling ? ' is-sparkling' : ''}${isOrbHovered || menuOpen ? ' is-active' : ''}`}
          aria-label="Interactive companion avatar — click for quick actions and expressions"
          aria-expanded={menuOpen}
          onClick={handleOrbClick}
          onDoubleClick={handleOrbDoubleClick}
          onMouseEnter={handleOrbEnter}
          onMouseLeave={handleOrbLeave}
        >
          <svg
            viewBox="0 0 120 120"
            className="pf-orb-svg"
            aria-hidden="true"
          >
            <defs>
              {/* Soft Cinema4D-style matte pearl 3D sphere shading */}
              <radialGradient
                ref={lightGradRef}
                id="pfOrbSurface"
                cx="46%"
                cy="42%"
                r="58%"
                fx="42%"
                fy="32%"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="38%" stopColor="#ededed" />
                <stop offset="72%" stopColor="#cccccc" />
                <stop offset="92%" stopColor="#8f8f8f" />
                <stop offset="100%" stopColor="#616161" />
              </radialGradient>

              {/* Subtle cool rim bounce light along bottom-right curvature */}
              <radialGradient id="pfOrbRim" cx="50%" cy="50%" r="50%">
                <stop offset="84%" stopColor="rgba(255,255,255,0)" />
                <stop offset="96%" stopColor="rgba(255,255,255,0.22)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
              </radialGradient>

              <clipPath id="pfOrbClip">
                <circle cx={SPHERE_CX} cy={SPHERE_CY} r={SPHERE_R} />
              </clipPath>
            </defs>

            {/* Pure 3D matte-white sphere (no container background) */}
            <circle cx={SPHERE_CX} cy={SPHERE_CY} r={SPHERE_R} fill="url(#pfOrbSurface)" />
            <circle cx={SPHERE_CX} cy={SPHERE_CY} r={SPHERE_R} fill="url(#pfOrbRim)" />

            {/* 3D spherically-projected expressive pill eyes + joyful smile */}
            <g clipPath="url(#pfOrbClip)">
              <g ref={leftEyeRef} className="pf-orb-eye">
                {renderEyeShape(-1)}
              </g>
              <g ref={rightEyeRef} className="pf-orb-eye">
                {renderEyeShape(1)}
              </g>
              <g
                ref={mouthRef}
                className={`pf-orb-mouth${isSparkling ? ' is-visible' : ''}`}
              >
                <path
                  d="M -9.5 -1 C -5.5 7.5, 5.5 7.5, 9.5 -1"
                  fill="none"
                  stroke="#050505"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </svg>

          {/* Twinkling 4-point sparkles when hovering Book a Call / Let's Discuss Your Project */}
          {isSparkling && (
            <div className="pf-orb-sparkles" aria-hidden="true">
              <svg className="pf-orb-spark pf-orb-spark-1" viewBox="0 0 24 24">
                <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6Z" fill="#ffffff" />
              </svg>
              <svg className="pf-orb-spark pf-orb-spark-2" viewBox="0 0 24 24">
                <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6Z" fill="#ffffff" />
              </svg>
              <svg className="pf-orb-spark pf-orb-spark-3" viewBox="0 0 24 24">
                <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6Z" fill="#ffffff" />
              </svg>
              <svg className="pf-orb-spark pf-orb-spark-4" viewBox="0 0 24 24">
                <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6Z" fill="#ffffff" />
              </svg>
              <svg className="pf-orb-spark pf-orb-spark-5" viewBox="0 0 24 24">
                <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6Z" fill="#ffffff" />
              </svg>
            </div>
          )}
        </button>

        {/* Sleepy floating Zzz indicator when idle */}
        {activeMood === 'sleepy' && !menuOpen && (
          <div className="pf-orb-zzz" aria-hidden="true">
            <span>z</span>
            <span>z</span>
          </div>
        )}

        {/* Interactive Monochrome Glass Quick-Action Popover */}
        {menuOpen && (
          <div className="pf-orb-popover" role="dialog" aria-label="Companion quick menu">
            <div className="pf-orb-popover-head">
              <span className="pf-orb-status-dot" />
              <span className="pf-orb-quip">{currentQuip.text}</span>
              <button
                type="button"
                className="pf-orb-close"
                aria-label="Close companion menu"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="pf-orb-moods" role="group" aria-label="Avatar expressions">
              {MOOD_CYCLE.map((m) => {
                const isSelected = (pinnedMood ?? 'neutral') === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`pf-orb-mood-chip${isSelected ? ' is-selected' : ''}`}
                    onClick={() => {
                      triggerBoop();
                      setPinnedMood(m.id === 'neutral' ? null : m.id);
                    }}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            <div className="pf-orb-actions">
              <a
                href="#projects"
                className="pf-orb-action-link"
                onClick={() => setMenuOpen(false)}
              >
                Projects ↗
              </a>
              <a
                href={LINKS.bookCall}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-orb-action-link pf-orb-action-primary"
                onClick={() => setMenuOpen(false)}
              >
                Book a Call ↗
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
