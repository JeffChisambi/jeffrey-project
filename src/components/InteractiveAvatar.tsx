import React, { useEffect, useRef } from 'react';

// Exact normalized coordinates from the 631x885 tight avatar crop (exported at 512x718)
const LEFT_EYE = { cx: 0.34786, cy: 0.42655, sizePct: 14.739 };
const RIGHT_EYE = { cx: 0.68859, cy: 0.46384, sizePct: 14.422 };

// Max gaze travel in fraction of avatar width (matches natural sclera limits behind eyelids)
const MAX_X_RATIO = 0.0265;
const MAX_Y_RATIO = 0.0155;

export const InteractiveAvatar: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftIrisRef = useRef<HTMLImageElement>(null);
  const rightIrisRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!desktopQuery.matches || reducedMotion.matches) return;

    const targetL = { x: 0, y: 0 };
    const targetR = { x: 0, y: 0 };
    const currentL = { x: 0, y: 0 };
    const currentR = { x: 0, y: 0 };
    let rafId = 0;

    const computeEyeOffset = (
      rect: DOMRect,
      eye: { cx: number; cy: number },
      clientX: number,
      clientY: number
    ) => {
      const ex = rect.left + rect.width * eye.cx;
      const ey = rect.top + rect.height * eye.cy;
      const dx = clientX - ex;
      const dy = clientY - ey;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.001) return { x: 0, y: 0 };

      // Smooth non-linear reach so near and far cursor positions both feel expressive
      const reach = Math.tanh(dist / 240);
      const maxX = rect.width * MAX_X_RATIO;
      const maxY = rect.width * MAX_Y_RATIO;
      return {
        x: (dx / dist) * maxX * reach,
        y: (dy / dist) * maxY * reach,
      };
    };

    const tick = () => {
      const ease = 0.18;
      currentL.x += (targetL.x - currentL.x) * ease;
      currentL.y += (targetL.y - currentL.y) * ease;
      currentR.x += (targetR.x - currentR.x) * ease;
      currentR.y += (targetR.y - currentR.y) * ease;

      if (leftIrisRef.current) {
        leftIrisRef.current.style.transform = `translate3d(calc(-50% + ${currentL.x.toFixed(2)}px), calc(-50% + ${currentL.y.toFixed(2)}px), 0)`;
      }
      if (rightIrisRef.current) {
        rightIrisRef.current.style.transform = `translate3d(calc(-50% + ${currentR.x.toFixed(2)}px), calc(-50% + ${currentR.y.toFixed(2)}px), 0)`;
      }

      const settled =
        Math.abs(targetL.x - currentL.x) < 0.02 &&
        Math.abs(targetL.y - currentL.y) < 0.02 &&
        Math.abs(targetR.x - currentR.x) < 0.02 &&
        Math.abs(targetR.y - currentR.y) < 0.02;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!desktopQuery.matches) return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const l = computeEyeOffset(rect, LEFT_EYE, e.clientX, e.clientY);
      const r = computeEyeOffset(rect, RIGHT_EYE, e.clientX, e.clientY);
      targetL.x = l.x;
      targetL.y = l.y;
      targetR.x = r.x;
      targetR.y = r.y;
      scheduleTick();
    };

    const onMouseLeave = () => {
      targetL.x = 0;
      targetL.y = 0;
      targetR.x = 0;
      targetR.y = 0;
      scheduleTick();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pf-desktop-avatar"
      aria-hidden="true"
    >
      <div className="pf-desktop-avatar-stage">
        {/* Layer 1: 3D-shaded white sclera eyeball backing */}
        <img
          src="/avatar/avatar-sclera.png"
          alt=""
          draggable={false}
          className="pf-avatar-layer"
        />

        {/* Layer 2: Moving 3D irises/pupils with original catchlights */}
        <img
          ref={leftIrisRef}
          src="/avatar/eye-left.png"
          alt=""
          draggable={false}
          className="pf-avatar-iris"
          style={{
            left: `${LEFT_EYE.cx * 100}%`,
            top: `${LEFT_EYE.cy * 100}%`,
            width: `${LEFT_EYE.sizePct}%`,
          }}
        />
        <img
          ref={rightIrisRef}
          src="/avatar/eye-right.png"
          alt=""
          draggable={false}
          className="pf-avatar-iris"
          style={{
            left: `${RIGHT_EYE.cx * 100}%`,
            top: `${RIGHT_EYE.cy * 100}%`,
            width: `${RIGHT_EYE.sizePct}%`,
          }}
        />

        {/* Layer 3: Transparent-background avatar face with eye apertures punched out */}
        <img
          src="/avatar/avatar-face.png"
          alt=""
          draggable={false}
          className="pf-avatar-layer pf-avatar-face"
        />
      </div>
    </div>
  );
};
