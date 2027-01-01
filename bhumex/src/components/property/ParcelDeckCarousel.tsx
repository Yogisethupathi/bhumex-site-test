import { useState, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '../../routes/paths';

export interface ParcelCardItem {
  slug: string;
  name: string;
  acres: string;
  category: string;
  shortDescription: string;
  asset: string;
  assetAlt: string;
}

interface ParcelDeckCarouselProps {
  items: ParcelCardItem[];
  returnTo: string;
}

export default function ParcelDeckCarousel({ items, returnTo }: ParcelDeckCarouselProps) {
  const [active, setActive] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const total = items.length;

  if (!total) return null;

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  function onTouchStart(e: TouchEvent<HTMLDivElement>) {
    setTouchStartX(e.touches[0].clientX);
  }

  function onTouchEnd(e: TouchEvent<HTMLDivElement>) {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
    setTouchStartX(null);
  }

  return (
    <div
      className="bx-pdeck"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
      }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Relevant Tamil Nadu parcels"
    >
      <div className="bx-pdeck__stage">
        {total > 1 && (
          <button
            type="button"
            className="bx-pdeck__arrow bx-pdeck__arrow--prev"
            onClick={prev}
            aria-label="Previous parcel"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}

        <div className="bx-pdeck__stack">
          {items.map((site, idx) => {
            const offset = (idx - active + total) % total;
            const isCurrent = offset === 0;
            const visibleDepth = offset <= 3 ? offset : -1;

            return (
              <article
                key={site.slug}
                className={`bx-pdeck__card${isCurrent ? ' is-active' : ''}`}
                aria-hidden={!isCurrent}
                onClick={() => {
                  if (!isCurrent && visibleDepth > 0) setActive(idx);
                }}
                style={{
                  zIndex: total - offset,
                  opacity: visibleDepth < 0 ? 0 : isCurrent ? 1 : Math.max(0.28, 0.72 - offset * 0.2),
                  pointerEvents: isCurrent || visibleDepth > 0 ? 'auto' : 'none',
                  transform:
                    visibleDepth < 0
                      ? 'translateX(-48px) scale(0.9)'
                      : `translateX(${offset * 46}px) scale(${1 - offset * 0.065})`,
                }}
              >
                <div className="bx-pdeck__media">
                  <img src={site.asset} alt={site.assetAlt} loading="lazy" />
                  <div className="bx-pdeck__media-fade" aria-hidden="true" />
                </div>
                <div className="bx-pdeck__body">
                  <div className="bx-pdeck__meta">
                    <span>{site.acres}</span>
                    <span>{site.category}</span>
                  </div>
                  <h3>{site.name}</h3>
                  <p>{site.shortDescription}</p>
                  <div className="bx-pdeck__links">
                    <Link to={`/properties/${site.slug}`} className="bx-pdeck__link bx-pdeck__link--primary" tabIndex={isCurrent ? 0 : -1}>
                      <span>Explore {site.name}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      to={paths.land3d}
                      state={{ siteSlug: site.slug, returnTo }}
                      className="bx-pdeck__link"
                      tabIndex={isCurrent ? 0 : -1}
                    >
                      <span>Experience in 3D</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {total > 1 && (
          <button
            type="button"
            className="bx-pdeck__arrow bx-pdeck__arrow--next"
            onClick={next}
            aria-label="Next parcel"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

      {total > 1 && (
        <div className="bx-pdeck__dots" role="tablist" aria-label="Select parcel">
          {items.map((site, idx) => (
            <button
              key={site.slug}
              type="button"
              role="tab"
              aria-selected={idx === active}
              aria-label={`Show ${site.name}`}
              className={`bx-pdeck__dot${idx === active ? ' is-active' : ''}`}
              onClick={() => setActive(idx)}
            />
          ))}
        </div>
      )}

      <style>{styles}</style>
    </div>
  );
}

const styles = `
.bx-pdeck {
  position: relative;
  background: transparent;
  border-radius: 0;
  padding: 8px 0 4px;
  overflow: hidden;
  outline: none;
  border: 0;
}

.bx-pdeck__stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 540px;
  margin: 0 auto;
  min-height: clamp(355px, 42vw, 405px);
}

.bx-pdeck__stack {
  position: relative;
  width: min(370px, calc(100% - 76px));
  height: clamp(350px, 41vw, 395px);
}

.bx-pdeck__card {
  position: absolute;
  inset: 0;
  background: #ffffff;
  border: 1px solid #e0e1e2;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 14px 32px -16px rgba(12, 34, 48, 0.16);
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease;
  cursor: pointer;
}

.bx-pdeck__card.is-active {
  cursor: default;
  border-color: #d2d8e2;
}

.bx-pdeck__media {
  position: relative;
  height: 50%;
  background: #f6f8fc;
  overflow: hidden;
}

.bx-pdeck__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.bx-pdeck__media-fade {
  display: none;
}

.bx-pdeck__body {
  padding: 14px 18px 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
  color: #0c2230;
}

.bx-pdeck__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6937d9;
  margin-bottom: 4px;
}

.bx-pdeck__body h3 {
  margin: 0 0 6px;
  font-family: 'Times New Roman', Times, Georgia, serif;
  font-weight: 400;
  font-size: clamp(1.3rem, 1.9vw, 1.6rem);
  line-height: 1.12;
  color: #0c2230;
}

.bx-pdeck__body p {
  margin: 0;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.84rem;
  line-height: 1.5;
  color: #526576;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bx-pdeck__links {
  margin-top: auto;
  padding-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
}

.bx-pdeck__link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.82rem;
  font-weight: 600;
  color: #0c2230;
  text-decoration: none;
  border-bottom: 1px solid rgba(12, 34, 48, 0.25);
  padding-bottom: 2px;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.bx-pdeck__link--primary {
  color: #6937d9;
  border-bottom-color: rgba(105, 55, 217, 0.45);
}

.bx-pdeck__link:hover {
  color: #6937d9;
  border-bottom-color: #6937d9;
}

.bx-pdeck__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 20;
  width: 34px;
  height: 34px;
  padding: 0;
  border-radius: 0;
  border: 0;
  background: transparent;
  color: #6937d9;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: color 0.2s ease, transform 0.2s ease;
}

.bx-pdeck__arrow svg {
  width: 22px;
  height: 22px;
}

.bx-pdeck__arrow:hover {
  color: #4410cf;
  transform: translateY(-50%) scale(1.12);
}

.bx-pdeck__arrow--prev {
  left: 4px;
}

.bx-pdeck__arrow--next {
  right: 4px;
}

.bx-pdeck__dots {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 16px auto 0;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(12, 34, 48, 0.06);
  position: relative;
  left: 50%;
  transform: translateX(-50%);
}

.bx-pdeck__dot {
  width: 7px;
  height: 7px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(12, 34, 48, 0.22);
  cursor: pointer;
  transition: width 0.25s ease, background-color 0.25s ease;
}

.bx-pdeck__dot.is-active {
  width: 20px;
  background: #6937d9;
}

@media (max-width: 640px) {
  .bx-pdeck__stack {
    width: calc(100% - 60px);
    height: 375px;
  }
  .bx-pdeck__arrow {
    width: 28px;
    height: 28px;
  }
}
`;
