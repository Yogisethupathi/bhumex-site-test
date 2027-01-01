import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Sparkles } from 'lucide-react';
import { HeadingIcon } from '../components/common/HeadingIcon';
import { corridors } from '../data/corridors';
import content from '../data/bhumexContent.json';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { registerCountUp } from '../hooks/useCountUp';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  EditorialCta,
  FaqSection,
  HighlightHeading,
} from '../components/common/PagePrimitives';

gsap.registerPlugin(ScrollTrigger);

const GSDP_ROWS = [
  ['1', 'Maharashtra', '38,798', '42,678', '49,394', '54,086', '9.90%'],
  ['2', 'Tamil Nadu', '28,300', '31,551', '35,678', '–', '16.00%'],
  ['3', 'Uttar Pradesh', '24,392', '26,991', '30,800', '39,800', '18.70%'],
  ['4', 'Gujarat', '24,630', '27,900', '29,820', '33,247', '13.00%'],
  ['5', 'Karnataka', '25,700', '28,091', '30,701', '33,055', '9.30%'],
  ['6', 'West Bengal', '17,190', '18,800', '20,318', '–', '9.37%'],
  ['7', 'Rajasthan', '15,700', '17,811', '19,890', '21,521', '13.44%'],
  ['8', 'Andhra Pradesh', '14,495', '16,410', '18,300', '19,751', '13.21%'],
  ['9', 'Telangana', '14,000', '16,490', '18,003', '19,617', '17.86%'],
  ['10', 'Madhya Pradesh', '13,871', '15,221', '16,945', '18,483', '9.73%'],
];

const ZONE_IMAGES = ['zone-1.webp', 'zone-2.webp', 'zone-3.webp', 'zone-4.webp'];

export default function InsightsPage() {
  usePageMeta({
    title: 'Industrial Corridor & Land Insights | BhumeX',
    description:
      'Market intelligence on Tamil Nadu industrial corridors, Mannur, defence manufacturing, GSDP growth, and strategic land planning.',
  });
  const [activeCategory, setActiveCategory] = useState('All Insights');
  const legacyRef = useRef<HTMLElement>(null);
  const newRef = useRef<HTMLDivElement>(null);

  useBhumexAnimations(newRef, [activeCategory]);

  useLayoutEffect(() => {
    const root = newRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const grid = root.querySelector('.bx-insights-grid');
      if (grid) {
        const cards = grid.querySelectorAll<HTMLElement>('.bx-insights-card');
        if (cards.length) {
          gsap.from(cards, {
            opacity: 0,
            x: 40,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 85%',
              once: true,
            },
          });
        }
      }

      root.querySelectorAll<HTMLElement>('.bx-insights-img').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 0% 0% 100%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, newRef);

    return () => ctx.revert();
  }, [activeCategory]);

  useLayoutEffect(() => {
    const root = legacyRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const select = gsap.utils.selector(root);

      select('.jll-media img').forEach((img: HTMLElement) => {
        gsap.fromTo(
          img,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.05,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: img, start: 'top 85%', once: true },
          }
        );
      });

      select('.jll-copy').forEach((copy: HTMLElement) => {
        gsap.from(copy, {
          opacity: 0,
          y: 18,
          duration: 0.7,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: copy, start: 'top 85%', once: true },
        });
      });

      const zoneGrid = root.querySelector('.zone-grid');
      if (zoneGrid) {
        const cards = zoneGrid.querySelectorAll('.zone-card');
        if (cards.length) {
          gsap.from(cards, {
            opacity: 0,
            y: 20,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: zoneGrid, start: 'top 85%', once: true },
          });
        }
      }

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        select('.gsdp-block .mel-header').forEach((el: HTMLElement) => {
          gsap.from(el, {
            opacity: 0,
            y: 14,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        });

        const gsdpTable = root.querySelector('.gsdp-table');
        if (gsdpTable) {
          const rows = gsdpTable.querySelectorAll<HTMLElement>('tbody .gsdp-row');
          const bars = gsdpTable.querySelectorAll<HTMLElement>('.gsdp-bar-fill');

          const tl = gsap.timeline({
            scrollTrigger: { trigger: gsdpTable, start: 'top 84%', once: true },
          });

          if (rows.length) {
            tl.from(
              rows,
              {
                opacity: 0,
                y: 8,
                duration: 0.75,
                stagger: 0.045,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0
            );
          }

          if (bars.length) {
            tl.fromTo(
              bars,
              { width: '0%' },
              {
                width: (_i, target: HTMLElement) => target.dataset.width || '0%',
                duration: 0.75,
                stagger: 0.045,
                ease: 'power3.out',
              },
              0.08
            );
          }
        }
      });

      registerCountUp(root);
    }, root);

    return () => ctx.revert();
  }, []);

  const { insights, faqs } = content;
  const featured = insights.articles.find((a) => a.slug === insights.featuredSlug) || insights.articles[0];
  const filteredArticles =
    activeCategory === 'All Insights'
      ? insights.articles
      : insights.articles.filter((a) => a.category === activeCategory);
  const insightFaqs = faqs.filter((f) => f.category === 'Insights');

  return (
    <>
      <section className="dark" ref={legacyRef}>
        <div className="about-block" style={{ paddingTop: 0 }}>
          <div className="jll-row">
            <div className="jll-media">
              <img src={`${import.meta.env.BASE_URL}zone-1.webp`} alt="Market Insights" />
            </div>
            <div className="jll-copy">
              <span className="jll-eyebrow">MARKET INSIGHTS</span>
              <h2>
                Tamil Nadu ranks <span>#2</span> in India&apos;s GSDP growth
              </h2>
              <p>
                With 16.00% year-on-year GSDP growth in 2024–25 and ₹35,678 billion projected for 2025–26, industrial
                corridors across Mannur, Cuddalore, Vikkravandi, and ECR Chennai continue to accelerate.
              </p>
            </div>
          </div>
        </div>

        <div className="zone-grid">
          {corridors.map(([title, text], i) => (
            <div
              className="zone-card"
              key={title}
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(10, 21, 37, .45), rgba(10, 21, 37, .78)), url(${import.meta.env.BASE_URL}${ZONE_IMAGES[i]})`,
              }}
            >
              <span className="zone-tag">INDUSTRIAL CORRIDOR · ZONE 0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="gsdp-block">
          <div className="mel-header">
            <h2>INDIA&apos;S ECONOMIC MOMENTUM</h2>
            <div className="mel-divider" />
            <p className="mel-subtitle">GSDP AT CURRENT PRICES (IN ₹ BILLIONS)</p>
          </div>

          <div className="gsdp-card">
            <table className="gsdp-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>STATE / UNION TERRITORY</th>
                  <th>2023-24<span>(₹ BILLIONS)</span></th>
                  <th>2024-25<span>(₹ BILLIONS)</span></th>
                  <th>2025-26<span>(₹ BILLIONS)</span></th>
                  <th>2026-27<span>(₹ BILLIONS)</span></th>
                  <th className="gsdp-change-head">CHANGE<span>(2024-25 ONLY)</span></th>
                </tr>
              </thead>
              <tbody>
                {GSDP_ROWS.map(([rank, state, y24, y25, y26, y27, change]) => {
                  const isTN = state === 'Tamil Nadu';
                  const pct = Math.min(92, Math.max(20, (parseFloat(change) / 21) * 100));
                  const renderCellNum = (val: string) => {
                    const digits = val.replace(/,/g, '');
                    if (!/^\d+$/.test(digits)) return val;
                    return (
                      <span data-target={digits} data-format="comma">
                        {val}
                      </span>
                    );
                  };
                  const [changeWhole, changeRest] = change.split('.');
                  return (
                    <tr key={rank} className={`gsdp-row${isTN ? ' gsdp-row--highlight' : ''}`}>
                      <td className="gsdp-rank">{rank}</td>
                      <td className="gsdp-state">{state}</td>
                      <td>{renderCellNum(y24)}</td>
                      <td>{renderCellNum(y25)}</td>
                      <td>{renderCellNum(y26)}</td>
                      <td>{renderCellNum(y27)}</td>
                      <td className="gsdp-change">
                        <div className="gsdp-change-wrap">
                          <div className="gsdp-bar-track" aria-hidden="true">
                            <div
                              className="gsdp-bar-fill"
                              data-width={`${pct.toFixed(1)}%`}
                              style={{ width: `${pct.toFixed(1)}%` }}
                            >
                              <span className="gsdp-bar-dot" />
                            </div>
                          </div>
                          <span className="gsdp-change-val">
                            ▲ <span data-target={changeWhole}>{changeWhole}</span>
                            {changeRest ? `.${changeRest}` : '%'}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="bx-page" ref={newRef}>
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">{insights.eyebrow}</span>
            <HighlightHeading
              as="h2"
              className="bx-h1 bx-anim-text"
              text={insights.heading}
              highlight={insights.highlight}
            />
            <p className="bx-lead bx-anim-text">{insights.intro}</p>
          </div>
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-split">
            <div>
              <figure className="bx-media bx-media--photo bx-media--cover bx-anim-image">
                <img
                  src={insights.featuredAsset}
                  alt="A divided highway running between industrial buildings and open land"
                  width={1600}
                  height={912}
                />
              </figure>
              <p className="bx-caption">Featured guide · {featured.category}</p>
            </div>
            <div className="bx-anim-text-group">
              <span className="bx-eyebrow bx-anim-text">FEATURED GUIDE</span>
              <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Sparkles}>{featured.title}</HeadingIcon></h2>
              <p className="bx-lead bx-anim-text" style={{ marginBottom: '1.75rem' }}>
                {featured.summary}
              </p>
              <div className="bx-anim-text">
                <EditorialCta label="Read article" to={`/insights/${featured.slug}`} />
              </div>
            </div>
          </div>
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">ALL GUIDES</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={BookOpen}>Explore all nine guides</HeadingIcon></h2>
          </div>

          <div className="bx-filters" role="tablist" aria-label="Filter insights by category">
            {insights.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`bx-chip${activeCategory === cat ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="bx-grid-3 bx-insights-grid">
            {filteredArticles.map((art) => {
              const isSvg = art.asset.endsWith('.svg');
              return (
                <article className="bx-card bx-insights-card" key={art.slug}>
                  <figure
                    className={`bx-media ${isSvg ? 'bx-media--contain' : 'bx-media--photo bx-media--cover'} bx-insights-img`}
                  >
                    <img
                      src={art.asset}
                      alt={art.assetAlt}
                      loading="lazy"
                      style={isSvg ? { aspectRatio: '16 / 10' } : undefined}
                    />
                  </figure>
                  <div className="bx-card-meta">
                    <span>{art.category}</span>
                  </div>
                  <h3>{art.title}</h3>
                  <p>{art.summary}</p>
                  <div>
                    <EditorialCta label="Read article" to={`/insights/${art.slug}`} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <FaqSection title="Insights & planning FAQs" items={insightFaqs} />
      </div>
    </>
  );
}
