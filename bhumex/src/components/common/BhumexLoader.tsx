import * as React from "react";
import { gsap } from "gsap";
import styles from "./BhumexLoader.module.css";

type Props = {
  active?: boolean;
  contained?: boolean;
  preview?: boolean;
  onExited?: () => void;
};

const TAGLINE = "EARTH CREATES EMPIRE";
const RING_DELAYS = [0, 0.15, 0.3, 0.45, 0.6];

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function isDevPreviewEnabled(): boolean {
  if (!import.meta.env.DEV || typeof window === "undefined") return false;
  return (
    window.location.search.includes("loaderPreview=1") ||
    window.location.hash.includes("loaderPreview=1")
  );
}

export default function BhumexLoader({
  active = true,
  contained = false,
  preview = false,
  onExited,
}: Props) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const ringsRef = React.useRef<HTMLDivElement>(null);
  const seedRef = React.useRef<HTMLSpanElement>(null);
  const lockupRef = React.useRef<HTMLDivElement>(null);
  const symbolRef = React.useRef<HTMLDivElement>(null);
  const nameRef = React.useRef<HTMLSpanElement>(null);
  const tagCharRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const doneRef = React.useRef(onExited);
  const breathTweenRef = React.useRef<gsap.core.Tween | null>(null);
  const exitTlRef = React.useRef<gsap.core.Timeline | null>(null);

  const effectiveActive = active || (import.meta.env.DEV && (preview || isDevPreviewEnabled()));

  React.useLayoutEffect(() => {
    doneRef.current = onExited;
  }, [onExited]);

  // Lock page scroll while full-screen loader is active and restore cleanly on exit/unmount
  React.useEffect(() => {
    if (contained || !effectiveActive) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [contained, effectiveActive]);

  // Entrance + continuous breathing animations (StrictMode-safe via gsap.context)
  React.useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        if (symbolRef.current) {
          gsap.set(symbolRef.current, { clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1 });
        }
        if (nameRef.current) {
          gsap.set(nameRef.current, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
        }
        return;
      }

      const seed = seedRef.current;
      const symbol = symbolRef.current;
      const name = nameRef.current;
      const lockup = lockupRef.current;
      const chars = tagCharRefs.current.filter((el): el is HTMLSpanElement => el !== null);

      if (seed) gsap.set(seed, { scale: 0, opacity: 1 });
      if (symbol) gsap.set(symbol, { clipPath: "inset(100% 0% 0% 0%)", y: 10, opacity: 0 });
      if (name) gsap.set(name, { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 });
      if (chars.length) gsap.set(chars, { opacity: 0, x: 4, letterSpacing: "0.42em" });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (seed) {
        tl.to(seed, { scale: 1, duration: 0.22 }, 0)
          .to(seed, { scale: 2.8, opacity: 0, duration: 0.24 }, 0.16);
      }

      if (symbol) {
        tl.to(
          symbol,
          { clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1, duration: 0.55 },
          0.14
        );
      }

      if (name) {
        tl.to(
          name,
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.55 },
          0.32
        );
      }

      if (chars.length) {
        tl.to(
          chars,
          {
            opacity: 1,
            x: 0,
            letterSpacing: "0.2em",
            duration: 0.4,
            stagger: 0.018,
          },
          0.48
        );
      }

      if (lockup) {
        breathTweenRef.current = gsap.to(lockup, {
          scale: 1.025,
          duration: 1.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: 0.85,
        });
      }
    }, rootRef);

    return () => {
      breathTweenRef.current?.kill();
      breathTweenRef.current = null;
      ctx.revert();
    };
  }, []);

  // Smooth exit transition (isolated from entrance context so active -> false never reverts entrance)
  React.useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (effectiveActive) {
      exitTlRef.current?.kill();
      exitTlRef.current = null;
      gsap.set(root, { autoAlpha: 1 });
      if (ringsRef.current) gsap.set(ringsRef.current, { opacity: 1 });
      if (lockupRef.current) gsap.set(lockupRef.current, { opacity: 1 });
      return;
    }

    const duration = prefersReducedMotion() ? 0 : 0.35;
    breathTweenRef.current?.kill();
    breathTweenRef.current = null;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          doneRef.current?.();
        },
      });
      exitTlRef.current = tl;

      if (ringsRef.current) {
        tl.to(ringsRef.current, { opacity: 0, duration: duration * 0.7, ease: "power2.out" }, 0);
      }
      if (lockupRef.current) {
        tl.to(
          lockupRef.current,
          { scale: 1.05, opacity: 0, duration: duration * 0.85, ease: "power2.out" },
          0
        );
      }
      tl.to(root, { autoAlpha: 0, duration, ease: "power2.out" }, 0);
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [effectiveActive]);

  return (
    <div
      ref={rootRef}
      className={`${styles.stage}${contained ? ` ${styles.stageContained}` : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Bhumex"
    >
      <div className={styles.field} aria-hidden="true">
        <div ref={ringsRef} className={styles.rings}>
          {RING_DELAYS.map((delay, i) => (
            <span
              key={i}
              className={styles.contour}
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </div>

        <span ref={seedRef} className={styles.seed} />

        <div ref={lockupRef} className={styles.lockup}>
          <div className={styles.mark}>
            <div ref={symbolRef} className={styles.symbol}>
              <svg viewBox="0 0 96 144" width="66" height="99" fill="white">
                <defs>
                  <filter id="bhumex-white" colorInterpolationFilters="sRGB">
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 1.18 0 0 -0.13"
                    />
                  </filter>
                  <linearGradient id="bx-violet">
                    <stop stopColor="#5834cd" />
                    <stop offset="1" stopColor="#845cff" />
                  </linearGradient>
                  <linearGradient id="bx-leaf">
                    <stop stopColor="#82cc42" />
                    <stop offset="1" stopColor="#b1ed42" />
                  </linearGradient>
                </defs>
                <path d="M0 26 23 14V130L0 144Z" />
                <path fill="url(#bx-violet)" d="M25 13 51 0 95 24 67 38Z" />
                <path fill="#6640e8" d="M67 38 95 24V53L67 68Z" />
                <path d="M39 85 66 70 95 86 68 101Z" />
                <path opacity=".75" d="M68 101 95 86V108L68 124Z" />
                <path fill="url(#bx-leaf)" d="M95 110V144H43Z" />
                <path opacity=".8" d="M28 129H62L40 144H28Z" />
              </svg>
            </div>
            <span ref={nameRef} className={styles.name} />
          </div>

          <span className={styles.tag}>
            {TAGLINE.split("").map((ch, i) => (
              <span
                key={i}
                ref={(el) => {
                  tagCharRefs.current[i] = el;
                }}
                className={styles.tagChar}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
