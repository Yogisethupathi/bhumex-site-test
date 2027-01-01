import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BhumexLoader from '../common/BhumexLoader';

gsap.registerPlugin(ScrollTrigger);

export type ScrollBasedVideoComProps = {
  /** URL of the 00:28–00:45 cut, served with byte ranges. */
  src?: string;
  /** First frame shown on browsers that restrict video preloading. */
  poster?: string;
  /** Optional explicit header clearance in pixels (otherwise auto-measured from .navbar). */
  headerOffset?: number;
  /** Number of viewport heights to scroll for the whole 17 seconds. */
  distance?: number;
  className?: string;
};

const concepts = [
  {
    start: 2.48,
    title: 'Destination hotel',
    summary: 'Winding garden paths lead guests from their rooms to the pool.',
  },
  {
    start: 4.48,
    title: 'Premium pool villas',
    summary: 'Each villa opens onto a private pool shaded by palms.',
  },
  {
    start: 6.26,
    title: 'Landmark restaurant',
    summary: 'A sweeping roof frames sea views from the dining terrace.',
  },
  {
    start: 8.16,
    title: 'Wedding destination',
    summary: 'A flower-lined aisle leads from the garden gate to the ceremony pavilion.',
  },
  {
    start: 10.04,
    title: 'Wellness retreat',
    summary: 'Quiet paths link spa pavilions built around a series of pools.',
  },
  {
    start: 11.89,
    title: 'Corporate campus',
    summary: 'A central garden gives teams a place to meet between office buildings.',
  },
  {
    start: 13.82,
    title: 'Experience centre',
    summary: 'Visitors can try new products in showrooms and watch live demonstrations.',
  },
] as const;

const twoDigits = (n: number) => String(n).padStart(2, '0');
const base = import.meta.env.BASE_URL;

function getConceptForTime(time: number): number {
  let idx = -1;
  while (idx + 1 < concepts.length && time >= concepts[idx + 1].start) {
    idx++;
  }
  return idx;
}

type VideoWithRVFC = HTMLVideoElement & {
  requestVideoFrameCallback?: (callback: (now: number, metadata: { mediaTime: number }) => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

export default function ScrollBasedVideoCom({
  src = `${base}assets/bhumex/videos/bhumex-ecr.mp4`,
  poster = `${base}assets/bhumex/videos/bhumex-ecr.webp`,
  headerOffset,
  distance,
  className = '',
}: ScrollBasedVideoComProps) {
  const id = useId();
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const conceptRef = useRef<HTMLDivElement>(null);

  const [activeChapter, setActiveChapter] = useState<number>(-1);
  const [renderedChapter, setRenderedChapter] = useState<number>(-1);
  const [videoError, setVideoError] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [navClearance, setNavClearance] = useState<number>(() =>
    typeof headerOffset === 'number' ? Math.max(0, headerOffset) + 32 : 118
  );

  const latestTargetTimeRef = useRef(0);
  const currentChapterRef = useRef(-1);
  const stRef = useRef<ScrollTrigger | null>(null);

  // Fade out previous concept before displaying the next with a smooth 0.35s fade and upward movement
  useEffect(() => {
    if (activeChapter === renderedChapter) return;

    const el = conceptRef.current;
    if (!el || renderedChapter < 0) {
      setRenderedChapter(activeChapter);
      return;
    }

    gsap.killTweensOf(el);
    gsap.to(el, {
      opacity: 0,
      y: -12,
      duration: 0.16,
      ease: 'power2.in',
      onComplete: () => {
        setRenderedChapter(activeChapter);
      },
    });
  }, [activeChapter, renderedChapter]);

  useEffect(() => {
    const el = conceptRef.current;
    if (!el || renderedChapter < 0) return;

    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out', clearProps: 'transform' }
    );
  }, [renderedChapter]);

  // Auto-calculate fixed navbar height + at least 32px clearance
  useEffect(() => {
    if (typeof headerOffset === 'number') {
      setNavClearance(Math.max(0, headerOffset) + 32);
      return;
    }

    const measureNav = () => {
      const navEl = document.querySelector<HTMLElement>('.navbar');
      if (!navEl) {
        setNavClearance(118);
        return;
      }
      const rect = navEl.getBoundingClientRect();
      const clearance = Math.ceil(Math.max(rect.bottom, rect.height) + 32);
      setNavClearance(clearance);
    };

    measureNav();
    const navEl = document.querySelector<HTMLElement>('.navbar');
    const ro = navEl ? new ResizeObserver(measureNav) : null;
    if (navEl && ro) ro.observe(navEl);
    window.addEventListener('resize', measureNav, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measureNav);
    };
  }, [headerOffset]);

  const handleRetryVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setVideoError(false);
    video.load();
  }, []);

  // Main GSAP ScrollTrigger + coalesced video seeking + RVFC caption sync
  // Use useLayoutEffect + gsap.context so ScrollTrigger pin-spacer is always reverted before React unmounts
  useLayoutEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const video = videoRef.current as VideoWithRVFC | null;
    if (!root || !stage || !video) return;

    let destroyed = false;
    let rvfcHandle = 0;
    let seekRafId = 0;

    const syncCaptionForTime = (mediaTime: number) => {
      const next = getConceptForTime(mediaTime);
      if (next !== currentChapterRef.current) {
        currentChapterRef.current = next;
        setActiveChapter(next);
      }
    };

    const flushSeek = () => {
      seekRafId = 0;
      if (destroyed || video.error) return;
      if (video.readyState < 1 || video.seeking) return;

      const targetTime = latestTargetTimeRef.current;
      if (Math.abs(video.currentTime - targetTime) > 0.016) {
        video.currentTime = targetTime;
      }
    };

    const scheduleSeek = () => {
      if (seekRafId || destroyed) return;
      seekRafId = requestAnimationFrame(flushSeek);
    };

    const scheduleFrameSync = () => {
      if (destroyed || typeof video.requestVideoFrameCallback !== 'function') return;
      rvfcHandle = video.requestVideoFrameCallback((_now, metadata) => {
        if (destroyed) return;
        const t = Number.isFinite(metadata?.mediaTime) ? metadata.mediaTime : video.currentTime;
        syncCaptionForTime(t);
        scheduleFrameSync();
      });
    };

    let refreshTimer = 0;
    const onLoadedMetadata = () => {
      if (video.readyState >= 1) setVideoReady(true);
      initScrollTrigger();
      ScrollTrigger.refresh();
    };

    const onSeeked = () => {
      syncCaptionForTime(video.currentTime);
      flushSeek();
    };

    const onError = () => {
      initScrollTrigger();
    };

    const initScrollTrigger = () => {
      stRef.current?.kill();
      stRef.current = null;

      if (video.error) {
        setVideoError(true);
        video.pause();
        video.muted = true;
        return;
      }

      setVideoError(false);

      if (video.readyState >= 1) {
        setVideoReady(true);
        video.pause();
        video.muted = true;
      }

      const getScrollScreens = () => {
        if (typeof distance === 'number') return Math.max(0.7, distance);
        const vw = window.innerWidth;
        if (vw >= 1024) return 1.15;
        if (vw >= 768) return 0.95;
        return 0.8;
      };

      // Responsive 80vh-115vh pin so downstream ScrollTriggers measure after the pin-spacer
      stRef.current = ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * getScrollScreens())}`,
        pin: stage,
        pinSpacing: true,
        scrub: 0.15,
        refreshPriority: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const duration =
            Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 17;
          const scrollProgress = Math.max(0, Math.min(1, self.progress));
          const targetTime = scrollProgress * duration;
          latestTargetTimeRef.current = targetTime;
          scheduleSeek();
          if (typeof video.requestVideoFrameCallback !== 'function') {
            syncCaptionForTime(targetTime);
          }
        },
      });
    };

    const ctx = gsap.context(() => {
      video.addEventListener('loadedmetadata', onLoadedMetadata);
      video.addEventListener('loadeddata', onLoadedMetadata);
      video.addEventListener('seeked', onSeeked);
      video.addEventListener('error', onError);

      scheduleFrameSync();
      initScrollTrigger();

      refreshTimer = window.setTimeout(() => {
        if (!destroyed) ScrollTrigger.refresh();
      }, 120);
    }, rootRef);

    return () => {
      destroyed = true;
      window.clearTimeout(refreshTimer);
      if (seekRafId) cancelAnimationFrame(seekRafId);
      if (rvfcHandle && typeof video.cancelVideoFrameCallback === 'function') {
        video.cancelVideoFrameCallback(rvfcHandle);
      }
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('loadeddata', onLoadedMetadata);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
      stRef.current?.kill();
      stRef.current = null;
      ctx.revert();
      video.pause();
      video.muted = true;
    };
  }, [src, distance]);

  const activeConcept = renderedChapter >= 0 ? concepts[renderedChapter] : null;
  const showStaticPoster = videoError;

  return (
    <section
      ref={rootRef}
      className={`bx-ecr ${className}`}
      aria-labelledby={id}
      style={
        {
          '--bx-nav-clear': `${navClearance}px`,
        } as CSSProperties
      }
    >
      <style>{styles}</style>
      <div className="bx-ecr__stage" ref={stageRef}>
        {!loaderDone && !videoError && (
          <BhumexLoader contained active={!videoReady} onExited={() => setLoaderDone(true)} />
        )}
        <div className="bx-ecr__player" aria-hidden="true">
          {showStaticPoster && (
            <img className="bx-ecr__poster" src={poster} alt="" />
          )}
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            width="1280"
            height="720"
            playsInline
            muted
            disablePictureInPicture
            preload="auto"
            style={showStaticPoster ? { opacity: 0, pointerEvents: 'none' } : undefined}
          />
        </div>

        <div className="bx-ecr__wrap">
          <header className="bx-ecr__intro">
            <p className="bx-ecr__kicker">East Coast Road</p>
            <h2 id={id}>
              One site. <em>Seven possibilities.</em>
            </h2>
            <p className="bx-ecr__copy">
              From private pool villas to a corporate campus, explore what could take shape on this
              stretch of coast.
            </p>
          </header>

          <div className="bx-ecr__bottom">
            <div className="bx-ecr__overlay">
              {!showStaticPoster && renderedChapter < 0 && (
                <div className="bx-ecr__hint" aria-hidden="true">
                  <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
                    <path
                      d="M10 2v19m-7-7 7 7 7-7"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Scroll to explore</span>
                </div>
              )}

              {!showStaticPoster && activeConcept && (
                <div
                  ref={conceptRef}
                  className="bx-ecr__scene"
                  role="region"
                  aria-live="polite"
                  aria-label="Active site concept"
                >
                  <span className="bx-ecr__count">
                    {twoDigits(renderedChapter + 1)} / {twoDigits(concepts.length)}
                  </span>
                  <h3 className="bx-ecr__name">{activeConcept.title}</h3>
                  <p className="bx-ecr__summary">{activeConcept.summary}</p>
                </div>
              )}
            </div>

            {videoError && (
              <div className="bx-ecr__controls">
                <button
                  type="button"
                  className="bx-ecr__retry"
                  onClick={handleRetryVideo}
                >
                  Retry video
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = `
@font-face {
  font-family: BXECRNews;
  src: url('${base}assets/bhumex/fonts/Newsreader-Regular-Variable.woff2') format('woff2');
  font-weight: 200 800;
  font-display: swap;
}
@font-face {
  font-family: BXECRNews;
  src: url('${base}assets/bhumex/fonts/Newsreader-Italic-Variable.woff2') format('woff2');
  font-style: italic;
  font-weight: 200 800;
  font-display: swap;
}
@font-face {
  font-family: BXECRSans;
  src: url('${base}assets/bhumex/fonts/Manrope-Variable.woff2') format('woff2');
  font-weight: 200 800;
  font-display: swap;
}

.bx-ecr {
  --bx-ink: #081e32;
  --bx-violet: #d4c2ff;
  --bx-lime: #adf71b;
  --bx-sans: BXECRSans, Manrope, system-ui, sans-serif;
  --bx-serif: BXECRNews, Newsreader, Georgia, serif;
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: 0;
  color: #ffffff;
  background: var(--bx-ink);
  text-align: left;
  font-family: var(--bx-sans);
  overflow-x: clip;
}
.bx-ecr * {
  box-sizing: border-box;
}

.bx-ecr__stage {
  position: relative;
  isolation: isolate;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  container-type: inline-size;
}

.bx-ecr__player {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  background: var(--bx-ink);
  pointer-events: none;
}

/* Crop the top-right corner watermark cleanly out of the visible frame */
.bx-ecr .bx-ecr__player video,
.bx-ecr .bx-ecr__player .bx-ecr__poster {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  margin: 0;
  object-fit: cover;
  object-position: center 65%;
  transform: scale(1.14);
  transform-origin: 18% 88%;
  border-radius: 0;
}

/* Subtle navy gradient overlay for text readability without hiding the video */
.bx-ecr__player::before {
  content: '';
  position: absolute;
  z-index: 1;
  inset: 0;
  background:
    radial-gradient(ellipse 65% 48% at 0% 0%, rgba(8, 30, 50, 0.38) 0%, transparent 75%),
    linear-gradient(
      to bottom,
      rgba(8, 30, 50, 0.42) 0%,
      rgba(8, 30, 50, 0.08) 32%,
      transparent 55%,
      rgba(8, 30, 50, 0.14) 72%,
      rgba(8, 30, 50, 0.62) 100%
    );
}

.bx-ecr__wrap {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  padding-top: var(--bx-nav-clear, 118px);
  padding-bottom: clamp(28px, 5.5svh, 64px);
  padding-inline: clamp(20px, 5.5cqw, 120px);
  gap: 24px;
}

.bx-ecr .bx-ecr__intro {
  position: static;
  width: 100%;
  max-width: 760px;
  background: none;
  padding: 0;
  margin: 0;
  color: inherit;
}

.bx-ecr .bx-ecr__kicker {
  display: flex;
  align-items: center;
  gap: 14px;
  font: 700 clamp(11px, 0.9cqw, 14px) / 1.4 var(--bx-sans);
  letter-spacing: 0.19em;
  text-transform: uppercase;
  color: var(--bx-lime);
  margin: 0 0 clamp(12px, 1.8svh, 22px);
}
.bx-ecr__kicker::before {
  content: '';
  width: clamp(26px, 3cqw, 52px);
  height: 1.5px;
  background: currentColor;
}

.bx-ecr .bx-ecr__intro h2 {
  color: #ffffff;
  margin: 0;
  font: 450 clamp(38px, 4.8cqw, 86px) / 1.04 var(--bx-serif);
  letter-spacing: -0.04em;
  text-transform: none;
  text-shadow: 0 2px 18px rgba(6, 19, 41, 0.28);
}

.bx-ecr .bx-ecr__intro em {
  font: inherit;
  font-style: italic;
  font-weight: 430;
  white-space: nowrap;
  color: var(--bx-violet);
  margin-left: 0.08em;
}

.bx-ecr .bx-ecr__copy {
  margin: clamp(10px, 1.2svh, 16px) 0 0;
  max-width: 30em;
  color: rgba(248, 249, 255, 0.92);
  font: 500 clamp(14px, 1.15cqw, 19px) / 1.5 var(--bx-sans);
  letter-spacing: -0.006em;
  text-wrap: pretty;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
}

.bx-ecr__bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
}

.bx-ecr__overlay {
  flex: 1 1 auto;
  min-width: 0;
  max-width: 680px;
}

.bx-ecr__hint {
  display: inline-flex;
  gap: 12px;
  align-items: center;
  font: 600 clamp(14px, 1.05cqw, 18px) / 1.4 var(--bx-sans);
  color: #ffffff;
}
.bx-ecr__hint svg {
  color: var(--bx-lime);
}

.bx-ecr__scene {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: baseline;
  column-gap: clamp(14px, 1.35cqw, 22px);
  row-gap: clamp(6px, 0.6cqw, 10px);
}

.bx-ecr__count {
  font: 700 clamp(11px, 0.92cqw, 15px) / 1.4 var(--bx-sans);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.09em;
  white-space: nowrap;
  color: var(--bx-lime);
}

.bx-ecr .bx-ecr__name {
  margin: 0;
  color: #ffffff;
  font: 450 clamp(26px, 2.5cqw, 48px) / 1.06 var(--bx-serif);
  letter-spacing: -0.025em;
  text-transform: none;
}

.bx-ecr .bx-ecr__summary {
  grid-column: 2;
  margin: 0;
  color: rgba(243, 246, 251, 0.94);
  font: 500 clamp(14px, 1.12cqw, 18px) / 1.48 var(--bx-sans);
  text-wrap: pretty;
  text-shadow: 0 1px 8px rgba(8, 30, 50, 0.45);
}

.bx-ecr__controls {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
}

.bx-ecr__retry {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.34);
  background: rgba(8, 30, 50, 0.56);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #ffffff;
  font: 600 13px / 1 var(--bx-sans);
  letter-spacing: 0.04em;
  cursor: pointer;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease;
}

.bx-ecr__retry:hover {
  background: rgba(255, 255, 255, 0.94);
  color: #081e32;
  border-color: #ffffff;
}

@container (max-width: 760px) {
  .bx-ecr__wrap {
    padding-bottom: max(28px, env(safe-area-inset-bottom));
    gap: 20px;
  }
  .bx-ecr .bx-ecr__intro h2 {
    font-size: clamp(32px, 10.5cqw, 52px);
    line-height: 1.03;
  }
  .bx-ecr .bx-ecr__intro em {
    display: block;
    margin: 0;
  }
  .bx-ecr__bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  .bx-ecr__scene {
    gap: 6px 12px;
  }
  .bx-ecr .bx-ecr__summary {
    grid-column: 1 / -1;
  }
}
`;
