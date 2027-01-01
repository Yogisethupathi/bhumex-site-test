import { useEffect, useRef } from 'react';

export default function GyroscopeCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.documentElement.classList.add('bx-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let currentAngle = -45;
    let targetAngle = -45;
    let visible = false;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      if (document.hidden || !visible) return;

      const diff = targetAngle - currentAngle;
      if (Math.abs(diff) < 0.08) {
        currentAngle = targetAngle;
      } else {
        currentAngle += diff * 0.65;
        rafId = requestAnimationFrame(tick);
      }

      el.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) rotate(${currentAngle}deg)`;
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const dx = e.clientX - targetX;
      const dy = e.clientY - targetY;
      if (visible && Math.hypot(dx, dy) > 2) {
        const nextAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
        const delta = Math.atan2(
          Math.sin(((nextAngle - targetAngle) * Math.PI) / 180),
          Math.cos(((nextAngle - targetAngle) * Math.PI) / 180)
        );
        targetAngle += (delta * 180) / Math.PI;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
      scheduleTick();
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('bx-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 22,
        height: 22,
        pointerEvents: 'none',
        zIndex: 100000,
        opacity: 0,
        transition: 'opacity 120ms ease',
        willChange: 'transform',
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M21 12L3 4L10 12L3 20L21 12Z"
          fill="#000000"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
