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
    let currentX = -100;
    let currentY = -100;
    let currentAngle = -45;
    let targetAngle = -45;
    let visible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const dx = e.clientX - targetX;
      const dy = e.clientY - targetY;
      if (visible && Math.hypot(dx, dy) > 2) {
        const nextAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
        // Shortest angular delta to avoid spinning 360deg across -180/180
        const delta = Math.atan2(
          Math.sin(((nextAngle - targetAngle) * Math.PI) / 180),
          Math.cos(((nextAngle - targetAngle) * Math.PI) / 180)
        );
        targetAngle += (delta * 180) / Math.PI;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
        el.style.opacity = '1';
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    const tick = () => {
      currentX = targetX;
      currentY = targetY;
      currentAngle += (targetAngle - currentAngle) * 0.65;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(${currentAngle}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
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
