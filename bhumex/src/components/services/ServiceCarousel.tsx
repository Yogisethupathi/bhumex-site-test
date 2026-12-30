import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';
import { paths } from '../../routes/paths';
import { image } from '../../utils/image';
import './ServiceCarousel.css';

const PER_PAGE = 3;
const PAGES = Math.ceil(services.length / PER_PAGE);

export default function ServiceCarousel() {
  const [page, setPage] = useState(0);
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLDivElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);

  const slice = services.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  // Reveal alternating rows as they enter the viewport (or when page switches)
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const rows = Array.from(root.querySelectorAll<HTMLElement>('.srv-row'));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const slug = (entry.target as HTMLElement).dataset.slug;
            if (slug) {
              setVisible((prev) => (prev[slug] ? prev : { ...prev, [slug]: true }));
            }
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    rows.forEach((row) => io.observe(row));
    return () => io.disconnect();
  }, [page]);

  // Smooth scroll-linked movement for the Prev/Next buttons (scrubbed by scroll position)
  useEffect(() => {
    const btns = btnsRef.current;
    const section = sectionRef.current;
    if (!btns || !section) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh - rect.bottom) / (vh * 0.45);
      const progress = Math.max(0, Math.min(1, raw));
      const x = (1 - progress) * -28;
      const y = (1 - progress) * 14;
      btns.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [page]);

  const changePage = (next: number) => {
    setPage(next);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="srv-wrap" ref={sectionRef}>
      <div className="srv-head">
        <h2>Our Services</h2>
        <span className="srv-head-line" aria-hidden="true" />
      </div>

      <div className="srv-list">
        {slice.map((s, idx) => {
          const globalIdx = page * PER_PAGE + idx;
          const isReverse = idx % 2 === 1;
          return (
            <Link
              key={s.slug}
              data-slug={s.slug}
              to={`${paths.services}/${s.slug}`}
              className={`srv-row${isReverse ? ' srv-row--reverse' : ''}${visible[s.slug] ? ' is-visible' : ''}`}
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <div className="srv-media">
                <img src={image(s.image)} alt={s.title} />
              </div>
              <div className="srv-copy">
                <span className="srv-num">{String(globalIdx + 1).padStart(2, '0')}</span>
                <div className="srv-text">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="srv-controls">
        <span className="srv-counter" aria-live="polite">
          {page + 1} of {PAGES}
        </span>
        <div className="srv-btns" ref={btnsRef}>
          <button
            type="button"
            className="srv-btn"
            aria-label="Previous services"
            disabled={page === 0}
            onClick={() => changePage(page - 1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="srv-btn"
            aria-label="Next services"
            disabled={page === PAGES - 1}
            onClick={() => changePage(page + 1)}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
