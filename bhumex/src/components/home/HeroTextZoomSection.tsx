import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroTextZoomSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const zoomWrapRef = useRef<HTMLDivElement>(null);
  const topLinesRef = useRef<HTMLDivElement>(null);
  const bottomLinesRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const zoomWrap = zoomWrapRef.current;
    const topLines = topLinesRef.current;
    const bottomLines = bottomLinesRef.current;
    const hint = hintRef.current;
    if (!section || !zoomWrap || !topLines || !bottomLines) return;

    const ctx = gsap.context(() => {
      gsap.set(topLines, {
        x: () => -window.innerWidth * 0.42,
        y: () => -window.innerHeight * 0.26,
      });
      gsap.set(bottomLines, {
        x: () => window.innerWidth * 0.42,
        y: () => window.innerHeight * 0.26,
      });
      gsap.set(zoomWrap, { scale: 1, opacity: 1, transformOrigin: '50% 50%' });

      const getDistance = () => {
        const w = window.innerWidth;
        return w >= 1024 ? 1.15 : w >= 768 ? 0.95 : 0.8;
      };

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * getDistance())}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1: Split text joins smoothly from top-left and bottom-right corners to center
      tl.to(topLines, { x: 0, y: 0, duration: 0.44, ease: 'power2.out' }, 0)
        .to(bottomLines, { x: 0, y: 0, duration: 0.44, ease: 'power2.out' }, 0);

      if (hint) {
        tl.to(hint, { opacity: 0, y: 12, duration: 0.18, ease: 'power1.out' }, 0.05);
      }

      // Phase 2: Joined text zooms forward smoothly and fades into the next section
      tl.to(zoomWrap, { scale: 6.5, force3D: false, duration: 0.52, ease: 'power2.in' }, 0.48)
        .to(zoomWrap, { opacity: 0, duration: 0.24, ease: 'power1.inOut' }, 0.72);
    }, sectionRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bx-htz"
      aria-label="End-to-end industrial expansion solutions"
    >
      <div className="bx-htz__stage">
        <div ref={zoomWrapRef} className="bx-htz__zoom">
          <div ref={topLinesRef} className="bx-htz__group bx-htz__group--top">
            <span className="bx-htz__line">END-TO-END</span>
            <span className="bx-htz__line bx-htz__line--accent">INDUSTRIAL</span>
          </div>
          <div ref={bottomLinesRef} className="bx-htz__group bx-htz__group--bottom">
            <span className="bx-htz__line">EXPANSION</span>
            <span className="bx-htz__line">SOLUTIONS</span>
          </div>
        </div>
        <span ref={hintRef} className="bx-htz__hint" aria-hidden="true">
          Scroll to continue
        </span>
      </div>
      <style>{styles}</style>
    </section>
  );
}

const styles = `
.bx-htz {
  position: relative;
  width: 100%;
  height: 100dvh;
  background: #ffffff;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.bx-htz::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(to bottom, #ffffff 0%, transparent 12%, transparent 88%, #ffffff 100%),
    linear-gradient(to right, #ffffff 0%, transparent 8%, transparent 92%, #ffffff 100%);
  z-index: 3;
}

.bx-htz__stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(76px, 11vh, 100px) clamp(24px, 5vw, 64px) clamp(48px, 7vh, 68px);
}

.bx-htz__zoom {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: clamp(8px, 1.6vh, 18px);
  will-change: transform, opacity;
  user-select: none;
}

.bx-htz__group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(2px, 0.5vh, 8px);
  will-change: transform;
}

.bx-htz__line {
  display: block;
  font-family: var(--bx-sans, 'Manrope', system-ui, sans-serif);
  font-weight: 800;
  font-size: clamp(2.1rem, min(7.8vw, 15.2dvh), 7.2rem);
  line-height: 0.96;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  color: #0f2744;
  white-space: nowrap;
}

.bx-htz__line--accent {
  color: #1e40af;
}

.bx-htz__hint {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--bx-sans, 'Manrope', system-ui, sans-serif);
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: rgba(15, 39, 68, 0.65);
  pointer-events: none;
}

@media (max-width: 640px) {
  .bx-htz__line {
    font-size: clamp(2.1rem, 12vw, 4rem);
    line-height: 0.98;
  }
}
`;
