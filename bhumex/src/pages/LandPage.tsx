import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, ClipboardCheck, MapPin, Workflow } from 'lucide-react';
import { HeadingIcon } from '../components/common/HeadingIcon';

gsap.registerPlugin(ScrollTrigger);
import { paths } from '../routes/paths';
import content from '../data/bhumexContent.json';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialCta, HighlightHeading } from '../components/common/PagePrimitives';
import Experience3DButton from '../components/common/Experience3DButton';
import ClosingCta from '../components/common/ClosingCta';
import './LandPage.css';

const PLOTS: [number, string][] = [
  [14, '702,298 1028,328 1010,486 773,480 767,365 700,338'],
  [17, '1056,332 1321,320 1319,499 1044,489'],
  [16.8, '1325,320 1568,338 1581,513 1321,499'],
  [12.6, '1574,340 1768,355 1808,500 1786,524 1584,513'],
  [10, '773,483 1009,488 990,670 815,666 817,568 755,553'],
  [20.6, '1038,514 1317,523 1313,730 1190,741 1085,759 1053,866 1007,860'],
  [13.3, '1320,523 1585,538 1595,700 1318,727'],
  [10.7, '1589,539 1790,548 1830,650 1817,707 1687,738 1679,705 1598,698'],
  [14, '790,672 985,674 969,858 949,860 943,911 1014,955 826,1011 772,956 808,789 767,777'],
];

const SITE_POINTS =
  '690,282 1165,326 1382,314 1770,354 1812,502 1790,503 1805,600 1832,650 1820,708 1765,736 1685,740 1678,707 1597,702 1192,742 1185,770 1086,760 1052,868 950,860 943,910 1017,956 826,1014 770,958 808,790 765,778 787,672 815,668 818,567 752,553 777,448 767,444 769,365 715,362 677,338';

const STAGES: { id: 1 | 2 | 3; label: string; sub: string }[] = [
  { id: 1, label: '137 acres', sub: 'Full site' },
  { id: 2, label: '9 plots', sub: 'Subdivision' },
  { id: 3, label: '20.6 acres', sub: 'Largest plot' },
];

export default function LandPage() {
  usePageMeta({
    title: 'Mannur 137-Acre Industrial Land Parcel | BhumeX',
    description:
      'Explore the 137-acre contiguous industrial land parcel in Mannur near Sriperumbudur and Oragadam with 9 subdivided plots and 3D masterplan preview.',
  });
  const navigate = useNavigate();
  const [stage, setStage] = useState<1 | 2 | 3>(2);
  const [hoveredPlot, setHoveredPlot] = useState<number | null>(null);
  const [mapHovered, setMapHovered] = useState(false);
  const [tipPos, setTipPos] = useState({ x: 0, y: 0 });
  const mannurRef = useRef<HTMLDivElement>(null);
  const assemblyRef = useRef<HTMLElement>(null);
  const newSectionsRef = useRef<HTMLDivElement>(null);

  useBhumexAnimations(mannurRef);
  useBhumexAnimations(newSectionsRef);

  useLayoutEffect(() => {
    const root = assemblyRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const headerItems = root.querySelectorAll<HTMLElement>('.mn-assembly-head');
      if (headerItems.length) {
        gsap.from(headerItems, {
          opacity: 0,
          y: 22,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 85%',
            once: true,
          },
        });
      }

      root.querySelectorAll<HTMLElement>('.mn-col').forEach((col) => {
        gsap.from(col, {
          opacity: 0,
          y: 28,
          ease: 'none',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: col,
            start: 'top 92%',
            end: 'top 55%',
            scrub: 0.5,
          },
        });
      });

      root.querySelectorAll<HTMLImageElement>('.mn-feature-img').forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: img,
              start: 'top 88%',
              end: 'top 38%',
              scrub: 0.5,
            },
          }
        );
      });
    }, assemblyRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const root = newSectionsRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mapEl = root.querySelector<HTMLElement>('.bx-locations-map');
      if (mapEl) {
        gsap.fromTo(
          mapEl,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: mapEl,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      const locList = root.querySelector<HTMLElement>('.bx-locations-list');
      if (locList) {
        const rows = locList.querySelectorAll<HTMLElement>('.bx-locations-row');
        if (rows.length) {
          gsap.from(rows, {
            opacity: 0,
            y: -20,
            duration: 0.55,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: locList,
              start: 'top 85%',
              once: true,
            },
          });
        }
      }
    }, newSectionsRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem('bhumex_land_scroll');
    if (saved) {
      sessionStorage.removeItem('bhumex_land_scroll');
      const y = Number(saved);
      if (!Number.isNaN(y)) {
        requestAnimationFrame(() => window.scrollTo(0, y));
      }
    }
  }, []);

  const open3DViewer = () => {
    sessionStorage.setItem('bhumex_land_scroll', String(window.scrollY));
    navigate(paths.land3d);
  };

  const mapUrl = `${import.meta.env.BASE_URL}mannur-map.webp`;
  const { land, properties, insights } = content;
  const relatedInsights = insights.articles.filter((a) =>
    land.relatedInsightSlugs.includes(a.slug)
  );

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="mn-page">
        <div className="mn-hero" id="mn-hero">
          <div className="mn-subnav">
            <div className="mn-logo">MANNUR</div>
          </div>

          <div className="mn-hero-main">
            <div className="mn-copy">
              <h1>
                Room to build
                <br />
                what comes next?
              </h1>
              <p>137 acres of land, planned as nine plots and served by 60 ft roads.</p>
              <div className="mn-btns">
                <a className="mn-btn" href="#mn-visit" onClick={(e) => { e.preventDefault(); scrollTo('mn-visit'); }}>
                  Request a site visit →
                </a>
                <a className="mn-under" href="#mn-plan" onClick={(e) => { e.preventDefault(); scrollTo('mn-plan'); }}>
                  See the master plan
                </a>
              </div>
            </div>

            <div className="mn-hero-art">
              <img
                src={`${import.meta.env.BASE_URL}assets/bhumex/web/bhumex-blueprint-mascot.webp`}
                alt="BhumeX mascot presenting site blueprint"
              />
            </div>
          </div>

          <a className="mn-cue" href="#mn-plan" onClick={(e) => { e.preventDefault(); scrollTo('mn-plan'); }}>
            Scroll to inspect the layout <span className="mn-cue-arrow" aria-hidden="true">↓</span>
          </a>
        </div>

        <section className="mn-sec" id="mn-plan">
          <div className="mn-scroll-stage">
            <div className="mn-pin">
              <div className="mn-grid" ref={mannurRef}>
                <div className="bx-anim-text-group">
                  <span className="mn-k bx-anim-text">Mannur master plan</span>
                  <h2 className="bx-anim-text">137 acres of land, planned as nine plots.</h2>
                  <p className="bx-anim-text">
                    Eight of the plots sit between 10 and 17 acres, and one sits at 20.6 acres, all
                    linked by 60 ft internal roads.
                  </p>
                  <ul className="mn-stages bx-anim-card-group">
                    {STAGES.map((item) => (
                      <li
                        key={item.id}
                        className={`${stage === item.id ? 'on ' : ''}bx-anim-card`}
                        onClick={() => setStage(item.id)}
                      >
                        <b>{item.label}</b>
                        <small>{item.sub}</small>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  style={{ position: 'relative' }}
                  onMouseEnter={() => setMapHovered(true)}
                  onMouseLeave={() => {
                    setMapHovered(false);
                    setHoveredPlot(null);
                  }}
                >
                  <svg
                    className="mn-plan-svg"
                    viewBox="600 80 1300 1100"
                    preserveAspectRatio="xMidYMid slice"
                    onPointerLeave={() => setHoveredPlot(null)}
                  >
                    <image href={mapUrl} width="1898" height="1265" />
                    <polygon className="mn-site" points={SITE_POINTS} />
                    <g>
                      {PLOTS.map(([acres, pts], i) => {
                        const isMain = i === 5;
                        const dimmed = stage === 1 || (stage === 3 && !isMain);
                        const highlighted = (stage === 3 && isMain) || hoveredPlot === i;
                        return (
                          <polygon
                            key={i}
                            points={pts}
                            className={`mn-plot${highlighted ? ' is-lit' : ''}`}
                            style={{ opacity: dimmed && hoveredPlot !== i ? 0.12 : 1 }}
                            onPointerMove={(e) => {
                              setHoveredPlot(i);
                              setTipPos({ x: e.clientX + 14, y: e.clientY + 14 });
                            }}
                          >
                            <title>Plot {i + 1}, {acres} acres</title>
                          </polygon>
                        );
                      })}
                    </g>
                    <g className="mn-lab" style={{ opacity: hoveredPlot === null && stage === 1 ? 1 : 0 }}>
                      <rect x="1195" y="380" width="300" height="52" />
                      <text x="1345" y="414">Full site, 137 acres</text>
                    </g>
                    <g className="mn-lab" style={{ opacity: hoveredPlot === null && stage === 3 ? 1 : 0 }}>
                      <rect x="1050" y="592" width="250" height="52" />
                      <text x="1175" y="626">Plot, 20.6 acres</text>
                    </g>
                  </svg>

                  <div
                    style={{
                      position: 'absolute',
                      right: '24px',
                      bottom: '20px',
                      transform: mapHovered
                        ? 'translateY(0) scale(1)'
                        : 'translateY(8px) scale(0.95)',
                      opacity: mapHovered ? 1 : 0,
                      pointerEvents: mapHovered ? 'auto' : 'none',
                      transition: 'opacity 0.22s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
                      zIndex: 4,
                    }}
                  >
                    <Experience3DButton label="Experience in 3D" onClick={open3DViewer} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mn-two" id="mn-why" ref={assemblyRef}>
          <div style={{ gridColumn: '1 / -1', marginBottom: '2.25rem' }}>
            <span className="bx-eyebrow mn-assembly-head">LAND ASSEMBLY</span>
            <h2 className="bx-h2 mn-assembly-head" style={{ margin: 0 }}>{land.assembly.heading}</h2>
          </div>

          <div className="mn-col">
            <h2>Scattered parcels</h2>
            <em>Assembling land piece by piece takes time.</em>
            <img
              className="mn-feature-img"
              src={`${import.meta.env.BASE_URL}mannur-scattered-parcels.webp`}
              alt="Aerial view of scattered land parcels separated across owners"
              width={1200}
              height={750}
              style={{ width: '100%', height: 'auto', aspectRatio: '16 / 10', objectFit: 'cover', display: 'block' }}
            />
            <p>Separate owners and separate access can leave gaps between the pieces.</p>
            <ul className="bx-bullets" style={{ marginTop: '1rem', marginBottom: 0 }}>
              {land.assembly.leftPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>

          <div className="mn-col">
            <h2>One connected layout</h2>
            <em>Plots are linked by 60 ft internal roads.</em>
            <img
              className="mn-feature-img"
              src={`${import.meta.env.BASE_URL}mannur-connected-layout.webp`}
              alt="Aerial view of one connected industrial plot layout linked by internal roads"
              width={1200}
              height={750}
              style={{ width: '100%', height: 'auto', aspectRatio: '16 / 10', objectFit: 'cover', display: 'block' }}
            />
            <p>
              9 plots total 129 acres. Roads take 8.26 acres, and a 60 ft approach road joins the
              Thiruvallur–Sriperumbudur road.
            </p>
            <ul className="bx-bullets" style={{ marginTop: '1rem', marginBottom: 0 }}>
              {land.assembly.rightPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mn-cta-foot" id="mn-visit">
          <h2>Walk the land before you decide.</h2>
          <a
            className="mn-btn"
            href="#mn-enquire"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('mn-enquire');
            }}
          >
            Request a site visit →
          </a>
          <p className="mn-note">Illustrative map. Verify boundaries, areas and approvals against official records.</p>
        </div>

        {hoveredPlot !== null && (
          <div
            className="mn-tip"
            style={{ transform: `translate3d(${tipPos.x}px, ${tipPos.y}px, 0)` }}
          >
            Plot {hoveredPlot + 1}, {PLOTS[hoveredPlot][0]} acres
          </div>
        )}
      </div>

      {/* Appended BhumeX Land Solutions & Evaluation Content */}
      <div className="bx-page" ref={newSectionsRef}>
        <section className="bx-section bx-section--border">
          <div className="bx-split">
            <div className="bx-anim-text-group">
              <span className="bx-eyebrow bx-anim-text">{land.eyebrow}</span>
              <HighlightHeading
                as="h2"
                className="bx-h1 bx-anim-text"
                text={land.heading}
                highlight={land.highlight}
              />
              <p className="bx-lead bx-anim-text">{land.intro}</p>
            </div>
            <div>
              <figure className="bx-media bx-media--photo bx-media--cover bx-anim-image">
                <img src={land.heroAsset} alt={land.heroAlt} width={1600} height={912} decoding="async" />
              </figure>
              <p className="bx-caption">{land.heroCaption}</p>
            </div>
          </div>
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-split" style={{ alignItems: 'start' }}>
            <div>
              <div className="bx-anim-text-group" style={{ marginBottom: '1.75rem' }}>
                <span className="bx-eyebrow bx-anim-text">INDUSTRIAL APPLICATIONS</span>
                <h2 className="bx-h2 bx-anim-text">Land for different industrial needs</h2>
              </div>
              <div className="bx-num-list">
                {land.applications.map((app) => (
                  <div className="bx-num-row" key={app.number} style={{ padding: '1.15rem 0' }}>
                    <div className="bx-num" style={{ fontSize: '1.5rem' }}>{app.number}</div>
                    <div>
                      <h3 style={{ fontFamily: '"Times New Roman", Times, Georgia, serif', fontSize: '1.2rem', fontWeight: 400, margin: '0 0 0.25rem', color: '#102336' }}>
                        {app.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.92rem', color: '#526272' }}>{app.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position: 'sticky', top: '5.5rem' }}>
              <figure className="bx-media bx-media--photo bx-media--cover bx-anim-image">
                <img
                  src={land.applicationsAsset}
                  alt={land.applicationsAlt}
                  width={1600}
                  height={912}
                  loading="lazy"
                />
              </figure>
              <p className="bx-caption">{land.applicationsCaption}</p>
            </div>
          </div>
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-split" style={{ alignItems: 'start' }}>
            <div className="bx-anim-text-group">
              <span className="bx-eyebrow bx-anim-text">GROSS VS USABLE AREA</span>
              <h2 className="bx-h2 bx-anim-text">{land.usableArea.heading}</h2>
              <ul className="bx-bullets bx-anim-text">
                {land.usableArea.points.map((pt) => (
                  <li key={pt.label}>
                    <strong style={{ color: '#102336' }}>{pt.label}:</strong> {pt.desc}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <figure className="bx-media bx-media--contain bx-anim-image">
                <img
                  src={land.usableArea.asset}
                  alt={land.usableArea.assetAlt}
                  width={1383}
                  height={922}
                  loading="lazy"
                />
              </figure>
              <p className="bx-caption">{land.usableArea.assetCaption}</p>
            </div>
          </div>
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group" style={{ marginBottom: '2rem' }}>
            <span className="bx-eyebrow bx-anim-text">EVALUATION FRAMEWORK</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={ClipboardCheck}>What makes land suitable for industry?</HeadingIcon></h2>
          </div>

          <div
            className="bx-stats bx-anim-card-group"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}
          >
            {land.criteria.map((c) => (
              <div className="bx-stat bx-anim-card" key={c.number} style={{ paddingRight: '1.25rem' }}>
                <span className="bx-stat-num" style={{ fontSize: '1.75rem' }}>{c.number}</span>
                <h3 style={{ fontFamily: '"Times New Roman", Times, Georgia, serif', fontSize: '1.2rem', fontWeight: 400, margin: '0.35rem 0 0.45rem', color: '#102336' }}>
                  {c.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: '#526272' }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-split" style={{ alignItems: 'center' }}>
            <div>
              <figure className="bx-media bx-media--contain bx-locations-map" style={{ maxWidth: '420px', margin: '0 auto' }}>
                <img
                  src="/assets/bhumex/web/regional-map.webp"
                  alt="Regional graphic marking the five BhumeX project locations in Tamil Nadu"
                  width={615}
                  height={922}
                  loading="lazy"
                />
              </figure>
              <p className="bx-caption" style={{ textAlign: 'center' }}>
                Illustrative regional map. Request a verified meeting point before travelling.
              </p>
            </div>

            <div className="bx-anim-text-group">
              <span className="bx-eyebrow bx-anim-text">TAMIL NADU PORTFOLIO</span>
              <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={MapPin}>Explore our industrial land locations</HeadingIcon></h2>
              <div className="bx-num-list bx-locations-list" style={{ marginTop: '2rem', gap: '2.25rem' }}>
                {properties.items.map((loc) => (
                  <div
                    className="bx-num-row bx-locations-row"
                    key={loc.slug}
                    style={{ gridTemplateColumns: '1fr auto', padding: '1.65rem 1.75rem', alignItems: 'center' }}
                  >
                    <div>
                      <strong style={{ display: 'block', fontFamily: '"Times New Roman", Times, Georgia, serif', fontSize: '1.45rem', fontWeight: 400, color: '#102336', marginBottom: '0.25rem' }}>
                        {loc.name}
                      </strong>
                      <span style={{ fontSize: '0.95rem', color: '#526272' }}>
                        {loc.acres} · {loc.category}
                      </span>
                    </div>
                    <Link to={`/properties/${loc.slug}`} className="bx-cta">
                      <span>Explore</span>
                      <span className="bx-cta__arrow" aria-hidden="true">→</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group" style={{ marginBottom: '2rem' }}>
            <span className="bx-eyebrow bx-anim-text">ACQUISITION WORKFLOW</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Workflow}>Land acquisition process</HeadingIcon></h2>
          </div>

          <div
            className="bx-stats bx-anim-card-group"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))' }}
          >
            {land.process.map((step, i) => (
              <div className="bx-stat bx-anim-card" key={step}>
                <span className="bx-eyebrow" style={{ marginBottom: '0.45rem' }}>STEP 0{i + 1}</span>
                <span style={{ display: 'block', fontFamily: '"Times New Roman", Times, Georgia, serif', fontSize: '1.18rem', color: '#102336', lineHeight: 1.25 }}>
                  {step}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group" style={{ marginBottom: '2rem' }}>
            <span className="bx-eyebrow bx-anim-text">FURTHER READING</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={BookOpen}>Related insights</HeadingIcon></h2>
          </div>
          <div className="bx-grid-3 bx-anim-card-group">
            {relatedInsights.map((art) => (
              <article className="bx-card bx-anim-card" key={art.slug}>
                <div className="bx-card-meta">
                  <span>{art.category}</span>
                </div>
                <h3>{art.title}</h3>
                <p>{art.summary}</p>
                <div>
                  <EditorialCta label="Read article" to={`/insights/${art.slug}`} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <ClosingCta
          eyebrow="SITE VISIT"
          headline="Tell us your land requirement at Mannur or across Tamil Nadu."
        />
      </div>
    </>
  );
}
