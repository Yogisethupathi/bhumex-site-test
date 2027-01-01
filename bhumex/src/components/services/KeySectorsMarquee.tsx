import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '../../routes/paths';
import './KeySectorsMarquee.css';

interface SectorCardData {
  slug: string;
  title: string;
  image: string;
}

const KEY_SECTORS: SectorCardData[] = [
  {
    slug: 'manufacturing',
    title: 'Manufacturing',
    image: '/photo_2026-12-24_14-45-35.webp',
  },
  {
    slug: 'logistics',
    title: 'Logistics and Warehousing',
    image: '/photo_2026-12-24_14-45-35 (2).webp',
  },
  {
    slug: 'industrial-parks',
    title: 'Industrial and Technology Parks',
    image: '/photo_2026-12-24_14-45-36 (2).webp',
  },
  {
    slug: 'healthcare-education',
    title: 'Healthcare and Education',
    image: '/photo_2026-12-24_14-45-37.webp',
  },
  {
    slug: 'renewable-energy',
    title: 'Renewable Energy',
    image: '/photo_2026-12-24_14-45-37 (2).webp',
  },
];

const DESKTOP_SPEED = 40; // px/s
const MOBILE_SPEED = 25; // px/s
const GAP_DESKTOP = 18;
const GAP_MOBILE = 16;

function getCardLayout(viewportWidth: number) {
  if (viewportWidth <= 680) {
    return { visible: 1.25, gap: GAP_MOBILE, speed: MOBILE_SPEED };
  }
  if (viewportWidth <= 1024) {
    return { visible: 2.3, gap: GAP_MOBILE, speed: DESKTOP_SPEED };
  }
  return { visible: 3.3, gap: GAP_DESKTOP, speed: DESKTOP_SPEED };
}

export default function KeySectorsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);

  const [entered, setEntered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);

  const base = import.meta.env.BASE_URL;
  const resolveImg = (src: string) => `${base}${src.replace(/^\//, '')}`;

  // Scroll entrance animation (plays once at top 85%)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -15% 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Measure card width, sequence width & duration for seamless infinite loop
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;
    if (!viewport || !track || !firstGroup) return;

    const measure = () => {
      const vw = viewport.clientWidth || 1000;
      const layout = getCardLayout(window.innerWidth);
      const cardW = Math.max(180, (vw - layout.gap * (Math.ceil(layout.visible) - 1)) / layout.visible);
      const seqW = KEY_SECTORS.length * (cardW + layout.gap);
      track.style.setProperty('--ksm-card-w', `${cardW}px`);
      track.style.setProperty('--ksm-seq-w', `${seqW}px`);
      track.style.setProperty('--ksm-dur', `${(seqW / layout.speed).toFixed(2)}s`);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    return () => ro.disconnect();
  }, []);

  const renderGroup = (isDuplicate: boolean) => (
    <div
      className="ksm-group"
      ref={isDuplicate ? undefined : firstGroupRef}
      aria-hidden={isDuplicate || undefined}
    >
      {KEY_SECTORS.map((sector) => (
        <Link
          key={`${isDuplicate ? 'dup' : 'main'}-${sector.slug}`}
          className="ksm-card"
          to={`${paths.industries}/${sector.slug}`}
          tabIndex={isDuplicate ? -1 : undefined}
        >
          <div className="ksm-img-wrap">
            <img src={resolveImg(sector.image)} alt={isDuplicate ? '' : sector.title} width={400} height={300} loading="lazy" decoding="async" />
          </div>
          <h3 className="ksm-title">{sector.title}</h3>
        </Link>
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className={`ksm-section${entered ? ' is-entered' : ''}${manualPaused ? ' is-paused' : ''}`}
      aria-label="Key sectors"
    >
      <div className="ksm-layout">
        <div className="ksm-aside">
          <h2 className="ksm-heading">Key sectors</h2>
          <button
            type="button"
            className="ksm-toggle"
            aria-pressed={manualPaused}
            aria-label={manualPaused ? 'Play sector carousel' : 'Pause sector carousel'}
            onClick={() => setManualPaused((p) => !p)}
          >
            {manualPaused ? 'Play' : 'Pause'}
          </button>
        </div>

        <div ref={viewportRef} className="ksm-viewport">
          <div ref={trackRef} className="ksm-track">
            {renderGroup(false)}
            {renderGroup(true)}
            {renderGroup(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
