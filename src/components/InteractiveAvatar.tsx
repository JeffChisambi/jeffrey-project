import React, { useCallback, useEffect, useRef, useState } from 'react';
import { LINKS } from '../data/content';

type Mood =
  | 'neutral'
  | 'happy'
  | 'excited'
  | 'curious'
  | 'surprised'
  | 'sleepy'
  | 'wink'
  | 'starry'
  | 'dizzy'
  | 'bliss';

type OrbSkin = 'pearl' | 'obsidian' | 'chrome';

type OrbVoiceKey =
  | 'soundOn'
  | 'bookCall'
  | 'contactOpen'
  | 'contactSent'
  | 'noDomain'
  | 'pet'
  | 'dizzy'
  | 'burst'
  | 'welcomeBack'
  | 'hey';

const ORB_VOICES: Record<OrbVoiceKey, string> = {
  soundOn: '/orb-voices/sound-on.mp3',
  bookCall: '/orb-voices/book-call.mp3',
  contactOpen: '/orb-voices/contact-open.mp3',
  contactSent: '/orb-voices/contact-sent.mp3',
  noDomain: '/orb-voices/no-domain.mp3',
  pet: '/orb-voices/pet.mp3',
  dizzy: '/orb-voices/dizzy.mp3',
  burst: '/orb-voices/burst.mp3',
  welcomeBack: '/orb-voices/welcome-back.mp3',
  hey: '/orb-voices/hey.mp3',
};

interface QuickTip {
  text: string;
  mood: Mood;
}

const CLICK_QUIPS: QuickTip[] = [
  { text: 'Every detail crafted to stand out.', mood: 'wink' },
  { text: 'Hover any case study to see it in color.', mood: 'curious' },
  { text: 'Try petting me or swirling around me!', mood: 'happy' },
  { text: 'Hold me down to charge a starburst ✦', mood: 'starry' },
];

const MOOD_CYCLE: { id: Mood; label: string }[] = [
  { id: 'neutral', label: 'Chill' },
  { id: 'happy', label: 'Happy' },
  { id: 'wink', label: 'Wink' },
  { id: 'curious', label: 'Curious' },
  { id: 'starry', label: 'Spark' },
];

const SKIN_OPTIONS: { id: OrbSkin; label: string }[] = [
  { id: 'pearl', label: 'Pearl' },
  { id: 'chrome', label: 'Chrome' },
  { id: 'obsidian', label: 'Obsidian' },
];

const SECTION_META: Record<string, { label: string; whisper: string }> = {
  top: { label: 'Intro', whisper: '' },
  projects: { label: 'Projects', whisper: 'Hover any project to reveal color' },
  'about-me': { label: 'About', whisper: 'Meet the mind behind the work' },
  process: { label: 'Process', whisper: 'Strategy to launch, zero fluff' },
  services: { label: 'Services', whisper: 'Crafted to stand out & scale' },
  reviews: { label: 'Reviews', whisper: '5.0 ★ client love' },
  faq: { label: 'FAQ', whisper: 'Got questions? Answers right here' },
  contact: { label: 'Contact', whisper: 'Available for work — let’s talk!' },
};

const SPHERE_CX = 60;
const SPHERE_CY = 60;
const SPHERE_R = 50;
const RING_R = 56.5;
const RING_CIRC = 2 * Math.PI * RING_R;
const EYE_BASE_SEP = 0.28;

function getTimeGreeting(): string {
  const hr = new Date().getHours();
  if (hr >= 5 && hr < 12) return 'Good morning — ready to build?';
  if (hr >= 12 && hr < 17) return 'Good afternoon — exploring the work?';
  if (hr >= 17 && hr < 22) return 'Good evening — welcome in!';
  return 'Late-night builder? Respect.';
}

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

// Pure Web Audio API tactile micro-chimes (opt-in, zero external audio files)
function playOrbTone(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  kind: 'boop' | 'sparkle' | 'pet' | 'dizzy' | 'burst' | 'copy'
) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;

    const note = (freq: number, start: number, dur: number, vol = 0.045, type: OscillatorType = 'sine') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(vol, now + start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    };

    if (kind === 'boop') {
      note(520, 0, 0.09, 0.04, 'sine');
      note(680, 0.04, 0.1, 0.035, 'triangle');
    } else if (kind === 'sparkle') {
      note(784, 0, 0.12, 0.032, 'sine');
      note(988, 0.055, 0.12, 0.032, 'sine');
      note(1318, 0.11, 0.18, 0.035, 'triangle');
    } else if (kind === 'pet') {
      note(620, 0, 0.1, 0.03, 'sine');
      note(740, 0.07, 0.12, 0.03, 'sine');
    } else if (kind === 'dizzy') {
      note(660, 0, 0.09, 0.03, 'triangle');
      note(520, 0.08, 0.09, 0.03, 'triangle');
      note(410, 0.16, 0.14, 0.028, 'sine');
    } else if (kind === 'burst') {
      note(440, 0, 0.1, 0.04, 'triangle');
      note(660, 0.04, 0.12, 0.04, 'sine');
      note(880, 0.08, 0.16, 0.045, 'sine');
      note(1320, 0.12, 0.24, 0.04, 'triangle');
    } else if (kind === 'copy') {
      note(880, 0, 0.09, 0.035, 'sine');
      note(1174, 0.06, 0.15, 0.038, 'sine');
    }
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export const InteractiveAvatar: React.FC = () => {
  const anchorRef = useRef<HTMLDivElement>(null);
  const leftEyeRef = useRef<SVGGElement>(null);
  const rightEyeRef = useRef<SVGGElement>(null);
  const mouthRef = useRef<SVGGElement>(null);
  const lightGradRef = useRef<SVGRadialGradientElement>(null);
  const orbBodyRef = useRef<HTMLButtonElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const voiceAudioRef = useRef<HTMLAudioElement | null>(null);
  const voiceCacheRef = useRef<Partial<Record<OrbVoiceKey, HTMLAudioElement>>>({});
  const voiceCooldownRef = useRef<Partial<Record<OrbVoiceKey, number>>>({});

  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [quipText, setQuipText] = useState<string>(() => getTimeGreeting());
  const [quipIdx, setQuipIdx] = useState(-1);
  const [pinnedMood, setPinnedMood] = useState<Mood | null>(null);
  const [activeMood, setActiveMood] = useState<Mood>('neutral');
  const [skin, setSkin] = useState<OrbSkin>('pearl');
  const [soundOn, setSoundOn] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('top');
  const [whisper, setWhisper] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [isBlinking, setIsBlinking] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isBooped, setIsBooped] = useState(false);
  const [isOrbHovered, setIsOrbHovered] = useState(false);
  const [isCharging, setIsCharging] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [rippleKey, setRippleKey] = useState(0);

  // Refs for RAF/event callbacks without re-subscribing listeners
  const moodOverrideRef = useRef<Mood | null>(null);
  const hoveredOrbRef = useRef(false);
  const soundOnRef = useRef(false);
  const tempMoodRef = useRef<Mood | null>(null);
  const blinkTimerRef = useRef<number>(0);
  const idleTimerRef = useRef<number>(0);
  const surpriseTimerRef = useRef<number>(0);
  const boopTimerRef = useRef<number>(0);
  const spinTimerRef = useRef<number>(0);
  const whisperTimerRef = useRef<number>(0);
  const whisperLockUntilRef = useRef<number>(0);
  const tempMoodTimerRef = useRef<number>(0);
  const chargeTimerRef = useRef<number>(0);
  const chargeTriggeredRef = useRef(false);
  const petRef = useRef({ lastX: 0, dir: 0, flips: 0, lastT: 0 });
  const orbitRef = useRef({ lastAngle: 0, accum: 0, lastT: 0, hadPrev: false });
  const keyBufRef = useRef('');

  const emailAddress = LINKS.email.replace(/^mailto:/i, '');

  const stopVoice = useCallback(() => {
    const active = voiceAudioRef.current;
    if (active) {
      active.pause();
      active.currentTime = 0;
      voiceAudioRef.current = null;
    }
    setIsSpeaking(false);
  }, []);

  const speakVoice = useCallback(
    (key: OrbVoiceKey, opts?: { force?: boolean; cooldownMs?: number }) => {
      if (!opts?.force && !soundOnRef.current) return;
      const now = Date.now();
      const cooldown = opts?.cooldownMs ?? 1200;
      const last = voiceCooldownRef.current[key] ?? 0;
      if (now - last < cooldown) return;
      voiceCooldownRef.current[key] = now;

      // Stop any currently speaking clip cleanly so lines never overlap
      if (voiceAudioRef.current) {
        voiceAudioRef.current.pause();
        voiceAudioRef.current.currentTime = 0;
      }

      let audio = voiceCacheRef.current[key];
      if (!audio) {
        audio = new Audio(ORB_VOICES[key]);
        audio.preload = 'auto';
        audio.volume = 0.92;
        voiceCacheRef.current[key] = audio;
      }

      audio.currentTime = 0;
      audio.onplay = () => setIsSpeaking(true);
      audio.onended = () => {
        if (voiceAudioRef.current === audio) {
          voiceAudioRef.current = null;
          setIsSpeaking(false);
        }
      };
      audio.onpause = () => {
        if (voiceAudioRef.current === audio) {
          setIsSpeaking(false);
        }
      };
      audio.onerror = () => {
        if (voiceAudioRef.current === audio) {
          voiceAudioRef.current = null;
          setIsSpeaking(false);
        }
      };

      voiceAudioRef.current = audio;
      void audio.play().catch(() => {
        setIsSpeaking(false);
      });
    },
    []
  );

  useEffect(() => {
    soundOnRef.current = soundOn;
    if (!soundOn) stopVoice();
  }, [soundOn, stopVoice]);

  useEffect(() => {
    return () => {
      stopVoice();
    };
  }, [stopVoice]);

  useEffect(() => {
    moodOverrideRef.current = pinnedMood;
    if (pinnedMood) {
      setActiveMood(pinnedMood);
    } else if (!hoveredOrbRef.current && !tempMoodRef.current) {
      setActiveMood('neutral');
    }
  }, [pinnedMood]);

  const showWhisper = useCallback((msg: string, ms = 2600) => {
    if (!msg) return;
    setWhisper(msg);
    window.clearTimeout(whisperTimerRef.current);
    whisperTimerRef.current = window.setTimeout(() => {
      setWhisper(null);
    }, ms);
  }, []);

  const flashMood = useCallback((mood: Mood, ms = 2200) => {
    tempMoodRef.current = mood;
    setActiveMood(mood);
    window.clearTimeout(tempMoodTimerRef.current);
    tempMoodTimerRef.current = window.setTimeout(() => {
      tempMoodRef.current = null;
      if (moodOverrideRef.current) {
        setActiveMood(moodOverrideRef.current);
      } else if (hoveredOrbRef.current) {
        setActiveMood('happy');
      } else {
        setActiveMood('neutral');
      }
    }, ms);
  }, []);

  const triggerBoop = useCallback(() => {
    setIsBooped(false);
    window.clearTimeout(boopTimerRef.current);
    window.requestAnimationFrame(() => {
      setIsBooped(true);
      boopTimerRef.current = window.setTimeout(() => setIsBooped(false), 420);
    });
  }, []);

  // Feature 1 & 2: Scroll Progress Ring + Section-Aware Live Whispers
  useEffect(() => {
    const updateProgress = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.max(0, Math.min(1, window.scrollY / docH)) : 0;
      setScrollPct(pct);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    const sectionIds = Object.keys(SECTION_META);
    let lastShownSection = 'top';
    let initialized = false;
    const initTimer = window.setTimeout(() => {
      initialized = true;
    }, 1400);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.28) {
            const id = entry.target.id;
            if (SECTION_META[id]) {
              setActiveSection(id);
              if (
                initialized &&
                id !== lastShownSection &&
                SECTION_META[id].whisper &&
                Date.now() > whisperLockUntilRef.current
              ) {
                lastShownSection = id;
                showWhisper(SECTION_META[id].whisper, 2400);
              }
            }
          }
        }
      },
      { threshold: [0.28, 0.55] }
    );

    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => {
      window.clearTimeout(initTimer);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      observer.disconnect();
    };
  }, [showWhisper]);

  // Feature 9: Tab Return "Welcome Back!" Reaction
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        triggerBoop();
        flashMood('wink', 1600);
        showWhisper('Welcome back!', 2200);
        speakVoice('welcomeBack', { cooldownMs: 8000 });
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [flashMood, showWhisper, speakVoice, triggerBoop]);

  // Feature 11 & 12: Global Click Ripple Glance + Secret "hey" Typing Easter Egg
  useEffect(() => {
    const onGlobalClick = (e: MouseEvent) => {
      if (anchorRef.current && anchorRef.current.contains(e.target as Node)) return;
      setRippleKey((k) => k + 1);
    };

    const onGlobalKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement | null)?.isContentEditable) {
        return;
      }
      if (e.key.length === 1 && /[a-z]/i.test(e.key)) {
        keyBufRef.current = (keyBufRef.current + e.key.toLowerCase()).slice(-4);
        if (keyBufRef.current.endsWith('hey') || keyBufRef.current.endsWith('hi')) {
          keyBufRef.current = '';
          triggerBoop();
          flashMood('excited', 2500);
          showWhisper('Hey there! Let’s build something bold.', 3000);
          speakVoice('hey', { cooldownMs: 2500 });
        }
      }
    };

    const onOrbWhisper = (e: Event) => {
      const detail = (e as CustomEvent<{ message?: string; mood?: Mood; ms?: number }>).detail;
      if (!detail?.message) return;
      const ms = detail.ms ?? 4200;
      whisperLockUntilRef.current = Date.now() + ms;
      triggerBoop();
      flashMood(detail.mood || 'curious', ms);
      showWhisper(detail.message, ms);
      if (/domain/i.test(detail.message)) {
        speakVoice('noDomain', { cooldownMs: 2200 });
      } else if (soundOnRef.current) {
        playOrbTone(audioCtxRef, 'boop');
      }
    };

    const onOrbContact = () => {
      setContactSent(false);
      setContactOpen(true);
      setMenuOpen(true);
      triggerBoop();
      flashMood('happy', 3000);
      speakVoice('contactOpen', { cooldownMs: 3000 });
    };

    window.addEventListener('click', onGlobalClick, { passive: true });
    window.addEventListener('keydown', onGlobalKey);
    window.addEventListener('pf:orb-whisper', onOrbWhisper);
    window.addEventListener('pf:orb-contact', onOrbContact);
    return () => {
      window.removeEventListener('click', onGlobalClick);
      window.removeEventListener('keydown', onGlobalKey);
      window.removeEventListener('pf:orb-whisper', onOrbWhisper);
      window.removeEventListener('pf:orb-contact', onOrbContact);
    };
  }, [flashMood, showWhisper, speakVoice, triggerBoop]);

  // Autonomous organic blinking (single & occasional double blink)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    let unmounted = false;

    const scheduleBlink = () => {
      const wait = 2800 + Math.random() * 3600;
      blinkTimerRef.current = window.setTimeout(() => {
        if (unmounted) return;
        setIsBlinking(true);
        window.setTimeout(() => {
          if (unmounted) return;
          setIsBlinking(false);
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

  // Main 3D spherical spring-physics gaze + CTA sparkle + Dizzy Orbit + velocity + scroll + touch gaze
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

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
      if (tempMoodRef.current) {
        setActiveMood(tempMoodRef.current);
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
      if (lightGradRef.current) {
        const fx = 38 + yaw * 24;
        const fy = 34 + pitch * 24;
        lightGradRef.current.setAttribute('fx', `${fx.toFixed(1)}%`);
        lightGradRef.current.setAttribute('fy', `${fy.toFixed(1)}%`);
      }
    };

    applyProjection(current.yaw, current.pitch);

    const tick = () => {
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
        if (!hoveredOrbRef.current && !moodOverrideRef.current && !tempMoodRef.current) {
          isSleepy = true;
          target.yaw = 0.06;
          target.pitch = 0.14;
          scheduleTick();
          syncMood();
        }
      }, 12000);
    };

    const onMouseMove = (e: MouseEvent) => {
      const el = orbBodyRef.current || anchorRef.current;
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

      // Feature 4: Dizzy Spiral Eyes when circling cursor closely around the orb
      const now = performance.now();
      if (dist > 36 && dist < 240) {
        const angle = Math.atan2(dy, dx);
        const orbit = orbitRef.current;
        if (orbit.hadPrev && now - orbit.lastT < 260) {
          let delta = angle - orbit.lastAngle;
          if (delta > Math.PI) delta -= Math.PI * 2;
          if (delta < -Math.PI) delta += Math.PI * 2;
          orbit.accum += delta;
          if (Math.abs(orbit.accum) > Math.PI * 3.4) {
            orbit.accum = 0;
            flashMood('dizzy', 2400);
            showWhisper('Whoa... getting dizzy!', 2200);
            speakVoice('dizzy', { cooldownMs: 3200 });
          }
        } else {
          orbit.accum = 0;
        }
        orbit.lastAngle = angle;
        orbit.lastT = now;
        orbit.hadPrev = true;
      } else {
        orbitRef.current.accum = 0;
        orbitRef.current.hadPrev = false;
      }

      // Hovering Book a Call / Let's Discuss Your Project -> Happy Smile + Sparkle
      const elTarget = e.target as HTMLElement | null;
      if (isBookOrDiscussCta(elTarget)) {
        if (contextMood !== 'excited') {
          contextMood = 'excited';
          syncMood();
          speakVoice('bookCall', { cooldownMs: 6500 });
        }
        return;
      }
      if (contextMood === 'excited') {
        contextMood = 'neutral';
        syncMood();
      }

      // Fast cursor whip -> brief surprised O-eyes
      const dt = Math.max(8, now - lastMouseT);
      const speed = Math.hypot(e.clientX - lastMouseX, e.clientY - lastMouseY) / dt;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      lastMouseT = now;

      if (speed > 3.2 && !moodOverrideRef.current && !hoveredOrbRef.current && !tempMoodRef.current) {
        contextMood = 'surprised';
        syncMood();
        window.clearTimeout(surpriseTimerRef.current);
        surpriseTimerRef.current = window.setTimeout(() => {
          contextMood = 'neutral';
          syncMood();
        }, 520);
        return;
      }

      // Context-aware reactions on other buttons and case studies
      if (elTarget && !moodOverrideRef.current && !hoveredOrbRef.current && !tempMoodRef.current) {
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

    const onTouchLook = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const el = orbBodyRef.current || anchorRef.current;
      if (!el) return;
      resetIdleTimer();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = touch.clientX - cx;
      const dy = touch.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.5) {
        const reach = Math.tanh(dist / 240);
        target.yaw = (dx / dist) * 0.54 * reach;
        target.pitch = (dy / dist) * 0.42 * reach;
        scheduleTick();
      }
    };

    resetIdleTimer();
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouchLook, { passive: true });
    window.addEventListener('touchmove', onTouchLook, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouchLook);
      window.removeEventListener('touchmove', onTouchLook);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(idleTimerRef.current);
      window.clearTimeout(surpriseTimerRef.current);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [flashMood, showWhisper, speakVoice]);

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

  // Feature 3: Petting / Head-Rubbing Detector directly on the Orb
  const handleOrbPointerMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const now = performance.now();
    const pet = petRef.current;
    if (now - pet.lastT > 550) {
      pet.flips = 0;
      pet.dir = 0;
      pet.lastX = e.clientX;
      pet.lastT = now;
      return;
    }
    const dx = e.clientX - pet.lastX;
    if (Math.abs(dx) > 9) {
      const dir = Math.sign(dx);
      if (pet.dir !== 0 && dir !== pet.dir) {
        pet.flips += 1;
        if (pet.flips >= 4) {
          pet.flips = 0;
          flashMood('bliss', 2200);
          showWhisper('Hehe, that tickles!', 2000);
          speakVoice('pet', { cooldownMs: 2800 });
        }
      }
      pet.dir = dir;
      pet.lastX = e.clientX;
      pet.lastT = now;
    }
  };

  // Feature 5: Press-and-Hold Charge-Up & Starburst Release
  const handleOrbMouseDown = () => {
    chargeTriggeredRef.current = false;
    window.clearTimeout(chargeTimerRef.current);
    chargeTimerRef.current = window.setTimeout(() => {
      setIsCharging(true);
      chargeTriggeredRef.current = true;
    }, 240);
  };

  const handleOrbMouseUp = () => {
    window.clearTimeout(chargeTimerRef.current);
    if (isCharging) {
      setIsCharging(false);
      setBurstKey((k) => k + 1);
      triggerBoop();
      flashMood('starry', 2400);
      showWhisper('Powered up ✦', 2000);
      speakVoice('burst', { cooldownMs: 2500 });
    }
  };

  const handleOrbClick = () => {
    if (chargeTriggeredRef.current) {
      chargeTriggeredRef.current = false;
      return;
    }
    triggerBoop();
    if (soundOnRef.current) playOrbTone(audioCtxRef, 'boop');
    if (!menuOpen) {
      setMenuOpen(true);
      setQuipText(quipIdx < 0 ? getTimeGreeting() : CLICK_QUIPS[quipIdx].text);
    } else {
      const next = (quipIdx + 1) % CLICK_QUIPS.length;
      setQuipIdx(next);
      setQuipText(CLICK_QUIPS[next].text);
      setPinnedMood(CLICK_QUIPS[next].mood);
    }
  };

  const handleOrbDoubleClick = () => {
    setIsSpinning(true);
    setPinnedMood('wink');
    speakVoice('hey', { cooldownMs: 2500 });
    window.clearTimeout(spinTimerRef.current);
    spinTimerRef.current = window.setTimeout(() => {
      setIsSpinning(false);
    }, 650);
  };

  const handleOrbEnter = () => {
    hoveredOrbRef.current = true;
    setIsOrbHovered(true);
    if (!moodOverrideRef.current && !tempMoodRef.current) setActiveMood('happy');
  };

  const handleOrbLeave = () => {
    hoveredOrbRef.current = false;
    setIsOrbHovered(false);
    window.clearTimeout(chargeTimerRef.current);
    setIsCharging(false);
    if (!moodOverrideRef.current && !tempMoodRef.current) setActiveMood('neutral');
  };

  // Feature 10: 1-Click Copy Email
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      triggerBoop();
      flashMood('excited', 1800);
      if (soundOnRef.current) playOrbTone(audioCtxRef, 'copy');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = LINKS.email;
    }
  };

  const featureColor = skin === 'obsidian' ? '#ffffff' : '#050505';
  const catchlightColor = skin === 'obsidian' ? '#050505' : '#ffffff';

  const renderEyeShape = (side: -1 | 1) => {
    if (isBlinking && activeMood !== 'dizzy') {
      return <rect x="-8" y="-1.6" width="16" height="3.2" rx="1.6" fill={featureColor} />;
    }

    switch (activeMood) {
      case 'happy':
      case 'excited':
        return (
          <path
            d="M -7.5 4 C -5.5 -6.5, 5.5 -6.5, 7.5 4"
            fill="none"
            stroke={featureColor}
            strokeWidth="5.2"
            strokeLinecap="round"
          />
        );
      case 'bliss':
        return (
          <>
            <path
              d="M -7.5 3.5 C -4.5 -5.5, 4.5 -5.5, 7.5 3.5"
              fill="none"
              stroke={featureColor}
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <ellipse
              cx={side * 2.5}
              cy="12"
              rx="5.5"
              ry="2.6"
              fill={featureColor}
              opacity="0.16"
            />
          </>
        );
      case 'dizzy':
        return (
          <g className="pf-orb-spiral">
            <path
              d="M 0 0 m 0 -1.5 a 1.5 1.5 0 1 1 -1.5 1.5 a 3.5 3.5 0 1 1 3.5 3.5 a 6 6 0 1 1 -6 -6 a 8.2 8.2 0 1 1 8.2 8.2"
              fill="none"
              stroke={featureColor}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        );
      case 'wink':
        if (side === 1) {
          return (
            <path
              d="M -7.5 2 C -4 -4.5, 4 -4.5, 7.5 2"
              fill="none"
              stroke={featureColor}
              strokeWidth="5.0"
              strokeLinecap="round"
            />
          );
        }
        return <rect x="-7" y="-14" width="14" height="28" rx="7" fill={featureColor} />;
      case 'curious':
        if (side === -1) {
          return <rect x="-7.4" y="-15" width="14.8" height="30" rx="7.4" fill={featureColor} />;
        }
        return <rect x="-6.6" y="-10" width="13.2" height="20" rx="6.6" fill={featureColor} />;
      case 'surprised':
        return <circle cx="0" cy="0" r="9.2" fill={featureColor} />;
      case 'sleepy':
        return <rect x="-8" y="-2.6" width="16" height="5.2" rx="2.6" fill={featureColor} />;
      case 'starry':
        return (
          <>
            <rect x="-7.2" y="-14" width="14.4" height="28" rx="7.2" fill={featureColor} />
            <circle cx="2.3" cy="-5" r="2.6" fill={catchlightColor} />
            <circle cx="-2" cy="4" r="1.3" fill={catchlightColor} opacity="0.78" />
          </>
        );
      case 'neutral':
      default:
        return <rect x="-7" y="-14.2" width="14" height="28.4" rx="7" fill={featureColor} />;
    }
  };

  const isSparkling = activeMood === 'excited';
  const showSmile = activeMood === 'excited' || activeMood === 'bliss' || isSpeaking;
  const dashOffset = RING_CIRC * (1 - scrollPct);

  const skinStops =
    skin === 'obsidian'
      ? ['#3b3b3b', '#1b1b1b', '#0d0d0d', '#060606', '#000000']
      : skin === 'chrome'
        ? ['#ffffff', '#dadada', '#969696', '#d8d8d8', '#444444']
        : ['#ffffff', '#ededed', '#cccccc', '#8f8f8f', '#616161'];

  return (
    <div ref={anchorRef} className="pf-desktop-avatar">
      <div className="pf-orb-wrap">
        <button
          ref={orbBodyRef}
          type="button"
          className={[
            'pf-orb-btn',
            isBooped ? 'is-booped' : '',
            isSpinning ? 'is-spinning' : '',
            isSparkling ? 'is-sparkling' : '',
            isSpeaking ? 'is-speaking' : '',
            activeMood === 'dizzy' ? 'is-dizzy' : '',
            activeMood === 'bliss' ? 'is-bliss' : '',
            isCharging ? 'is-charging' : '',
            isOrbHovered || menuOpen ? 'is-active' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-label="Interactive companion orb — click for controls, hold to charge, pet or swirl"
          aria-expanded={menuOpen}
          onClick={handleOrbClick}
          onDoubleClick={handleOrbDoubleClick}
          onMouseEnter={handleOrbEnter}
          onMouseLeave={handleOrbLeave}
          onMouseMove={handleOrbPointerMove}
          onMouseDown={handleOrbMouseDown}
          onMouseUp={handleOrbMouseUp}
          onTouchStart={handleOrbMouseDown}
          onTouchEnd={handleOrbMouseUp}
          onTouchCancel={() => {
            window.clearTimeout(chargeTimerRef.current);
            setIsCharging(false);
          }}
        >
          {/* Global click pulse ripple ring */}
          {rippleKey > 0 && <span key={rippleKey} className="pf-orb-ripple" aria-hidden="true" />}

          {/* Charge-up starburst particle explosion */}
          {burstKey > 0 && (
            <div key={burstKey} className="pf-orb-burst" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className="pf-orb-burst-star"
                  style={{ ['--burst-angle' as string]: `${i * 45}deg` }}
                >
                  ✦
                </span>
              ))}
            </div>
          )}

          <svg viewBox="0 0 120 120" className="pf-orb-svg" aria-hidden="true">
            <defs>
              <radialGradient
                ref={lightGradRef}
                id="pfOrbSurface"
                cx="46%"
                cy="42%"
                r="58%"
                fx="42%"
                fy="32%"
              >
                <stop offset="0%" stopColor={skinStops[0]} />
                <stop offset="38%" stopColor={skinStops[1]} />
                <stop offset="72%" stopColor={skinStops[2]} />
                <stop offset="92%" stopColor={skinStops[3]} />
                <stop offset="100%" stopColor={skinStops[4]} />
              </radialGradient>

              <radialGradient id="pfOrbRim" cx="50%" cy="50%" r="50%">
                <stop offset="84%" stopColor="rgba(255,255,255,0)" />
                <stop
                  offset="96%"
                  stopColor={skin === 'obsidian' ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.22)'}
                />
                <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
              </radialGradient>

              <clipPath id="pfOrbClip">
                <circle cx={SPHERE_CX} cy={SPHERE_CY} r={SPHERE_R} />
              </clipPath>
            </defs>

            {/* Feature 1: Subtle Scroll Progress Ring hugging the orb */}
            <circle
              cx={SPHERE_CX}
              cy={SPHERE_CY}
              r={RING_R}
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1.5"
            />
            <circle
              cx={SPHERE_CX}
              cy={SPHERE_CY}
              r={RING_R}
              fill="none"
              stroke="rgba(255,255,255,0.78)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray={RING_CIRC}
              strokeDashoffset={dashOffset}
              transform={`rotate(-90 ${SPHERE_CX} ${SPHERE_CY})`}
              className="pf-orb-progress"
            />

            {/* Pure 3D sphere */}
            <circle cx={SPHERE_CX} cy={SPHERE_CY} r={SPHERE_R} fill="url(#pfOrbSurface)" />
            <circle cx={SPHERE_CX} cy={SPHERE_CY} r={SPHERE_R} fill="url(#pfOrbRim)" />

            {/* 3D spherically-projected expressive eyes + joyful smile */}
            <g clipPath="url(#pfOrbClip)">
              <g ref={leftEyeRef} className="pf-orb-eye">
                {renderEyeShape(-1)}
              </g>
              <g ref={rightEyeRef} className="pf-orb-eye">
                {renderEyeShape(1)}
              </g>
              <g
                ref={mouthRef}
                className={`pf-orb-mouth${showSmile ? ' is-visible' : ''}${isSpeaking ? ' is-talking' : ''}`}
              >
                {isSpeaking && activeMood !== 'excited' && activeMood !== 'bliss' ? (
                  <ellipse
                    cx="0"
                    cy="2"
                    rx="6.2"
                    ry="4.2"
                    fill={featureColor}
                    className="pf-orb-talk-oval"
                  />
                ) : (
                  <path
                    d="M -9 -1 C -5 7, 5 7, 9 -1"
                    fill="none"
                    stroke={featureColor}
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                )}
              </g>
            </g>
          </svg>

          {/* Siri-like monochrome voice wave indicator while speaking */}
          {isSpeaking && (
            <span className="pf-orb-voice-wave" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
          )}

          {/* Twinkling 4-point sparkles on Book a Call / Let's Discuss Your Project */}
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

        {/* Section-aware / reaction micro-whisper toast (auto-fades cleanly) */}
        {whisper && !menuOpen && (
          <div className="pf-orb-whisper" role="status" aria-live="polite">
            {whisper}
          </div>
        )}

        {/* Interactive Monochrome Frosted-Glass Control Popover */}
        {menuOpen && (
          <div className="pf-orb-popover" role="dialog" aria-label={contactOpen ? 'Send a message to Jeffrey' : 'Companion quick menu'}>
            <div className="pf-orb-popover-head">
              <span className="pf-orb-status-dot" />
              <div className="pf-orb-head-copy">
                <span className="pf-orb-quip">
                  {contactOpen ? 'Send a quick message' : quipText}
                </span>
                <span className="pf-orb-meta">
                  {contactOpen
                    ? `To ${emailAddress}`
                    : `${SECTION_META[activeSection]?.label ?? 'Intro'} · ${Math.round(scrollPct * 100)}%`}
                </span>
              </div>
              <button
                type="button"
                className="pf-orb-close"
                aria-label="Close companion menu"
                onClick={() => {
                  setMenuOpen(false);
                  setContactOpen(false);
                }}
              >
                ×
              </button>
            </div>

            {contactOpen ? (
              <form
                className="pf-orb-contact-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmedEmail = contactEmail.trim();
                  const trimmedMsg = contactMessage.trim();
                  if (!trimmedEmail || !trimmedMsg) return;
                  const subject = encodeURIComponent(`Project Inquiry from ${trimmedEmail}`);
                  const body = encodeURIComponent(
                    `From: ${trimmedEmail}\n\n${trimmedMsg}`
                  );
                  window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
                  setContactSent(true);
                  speakVoice('contactSent', { cooldownMs: 2000 });
                }}
              >
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="Your email address"
                  className="pf-orb-input"
                  aria-label="Your email address"
                />
                <textarea
                  required
                  rows={3}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Short message..."
                  className="pf-orb-textarea"
                  aria-label="Short message"
                />
                <button type="submit" className="pf-orb-submit">
                  {contactSent ? 'Opening email client ✓' : `Send to ${emailAddress}`}
                </button>

                <div className="pf-orb-whatsapp">
                  <span>Or contact me directly on WhatsApp via </span>
                  <a
                    href="https://wa.me/265990342842"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    0990342842
                  </a>
                </div>

                <button
                  type="button"
                  className="pf-orb-action-link"
                  style={{ width: '100%' }}
                  onClick={() => setContactOpen(false)}
                >
                  ← Back to Orb Controls
                </button>
              </form>
            ) : (
              <>
                {/* Expression switcher */}
                <div className="pf-orb-row-label">Mood</div>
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
                          if (soundOn) playOrbTone(audioCtxRef, 'boop');
                          setPinnedMood(m.id === 'neutral' ? null : m.id);
                        }}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>

                {/* 3-Finish Material Switcher + Sound Toggle */}
                <div className="pf-orb-row-between">
                  <span className="pf-orb-row-label" style={{ marginBottom: 0 }}>Finish</span>
                  <button
                    type="button"
                    className={`pf-orb-sound-btn${soundOn ? ' is-on' : ''}`}
                    onClick={() => {
                      const next = !soundOn;
                      setSoundOn(next);
                      if (next) {
                        speakVoice('soundOn', { force: true, cooldownMs: 400 });
                      } else {
                        stopVoice();
                      }
                    }}
                  >
                    {soundOn ? (isSpeaking ? 'Speaking…' : 'Voice On') : 'Voice Off'}
                  </button>
                </div>
                <div className="pf-orb-moods" role="group" aria-label="Orb finish">
                  {SKIN_OPTIONS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`pf-orb-mood-chip${skin === s.id ? ' is-selected' : ''}`}
                      onClick={() => {
                        triggerBoop();
                        if (soundOn) playOrbTone(audioCtxRef, 'boop');
                        setSkin(s.id);
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                {/* Quick Utilities: Copy Email, Back to Top, Projects, Send Message */}
                <div className="pf-orb-actions">
                  <button
                    type="button"
                    className="pf-orb-action-link"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? 'Copied ✓' : 'Copy Email'}
                  </button>
                  <button
                    type="button"
                    className="pf-orb-action-link"
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      setMenuOpen(false);
                    }}
                  >
                    Back to Top ↑
                  </button>
                  <a
                    href="#projects"
                    className="pf-orb-action-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    Projects ↗
                  </a>
                  <button
                    type="button"
                    className="pf-orb-action-link pf-orb-action-primary"
                    onClick={() => {
                      setContactOpen(true);
                      speakVoice('contactOpen', { cooldownMs: 3000 });
                    }}
                  >
                    Message ✉
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
