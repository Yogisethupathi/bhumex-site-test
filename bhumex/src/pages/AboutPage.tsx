import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, TrendingUp, Workflow } from 'lucide-react';
import { HeadingIcon } from '../components/common/HeadingIcon';
import content from '../data/bhumexContent.json';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { useCountUp } from '../hooks/useCountUp';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialCta, HighlightHeading, StatsStrip } from '../components/common/PagePrimitives';
import './AboutPage.css';

gsap.registerPlugin(ScrollTrigger);

const SERVICES_ECOSYSTEM = [
  ['01', 'Strategic Services', 'Land aggregation, acquisition intelligence, and complete strategies for precision expansion.'],
  ['02', 'Legal & Liaisoning', 'Title verification, government approvals, zoning support, and compliance strategy.'],
  ['03', 'Infrastructure Dev', 'Industrial parks, internal roads, utilities, and logistics support built to scale.'],
  ['04', 'Expansion Models', 'Organic and inorganic development, lease structures, and industrial partnerships.'],
  ['05', 'Integrated Delivery', 'Single-window execution from site identification to operational handover.'],
];

const INTELLIGENCE_DB = [
  ['01', 'Acreage Needs', 'Track which industries need what acreage for expansion planning.'],
  ['02', 'Road & Water', 'Road & water requirements and water dependency mapping.'],
  ['03', 'Power & Labor', 'Power infrastructure analysis and labor intensity profiling per sector.'],
  ['04', 'Logistics', 'Logistics sensitivity scoring for supply chain alignment.'],
  ['05', 'Environment', 'Environmental classification and compliance zoning intelligence.'],
];

const INTEGRATION_LAYERS = [
  'Land Intelligence',
  'Infrastructure Prediction',
  'Policy Understanding',
  'Logistics Analysis',
  'Legal Structuring',
  'Corridor Timing',
  'Workforce Access',
  'Utility Sustainability',
  'Environmental Clearance',
  'Market Demand Mapping',
];

const SUPPORTED_INDUSTRIES = [
  ['01', 'Manufacturing', 'Heavy, light, and precision manufacturing units requiring industrial zoning and logistics access.'],
  ['02', 'Logistics & Warehousing', 'Warehousing hubs, distribution centers, and freight corridors with highway connectivity.'],
  ['03', 'Healthcare & Education', 'Hospitals, medical campuses, universities, and skill development centers.'],
  ['04', 'Industrial & Technology Parks', 'Integrated industrial and IT parks with modern infrastructure.'],
  ['05', 'Renewable Energy', 'Solar parks, wind farms, and green energy infrastructure.'],
];

function IntelIcon({ index }: { index: number }) {
  const props = {
    width: 34,
    height: 34,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (index) {
    case 0:
      return (
        <svg {...props}>
          <path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3V7Z" />
          <path d="M9 4v13M15 7v13" />
        </svg>
      );
    case 1:
      return (
        <svg {...props}>
          <path d="M5 20L9 4M19 20l-4-16M12 6v2M12 11v2M12 16v2" />
        </svg>
      );
    case 2:
      return (
        <svg {...props}>
          <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8Z" />
        </svg>
      );
    case 3:
      return (
        <svg {...props}>
          <path d="M1 7h13v9H1zM14 10h4l3 3v3h-7z" />
          <circle cx="5.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="17.5" r="2" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
  }
}

export default function AboutPage() {
  usePageMeta({
    title: 'About BhumeX — Industrial Land Intelligence & Execution',
    description:
      'Learn how BhumeX transforms fragmented land into institutional-grade industrial parks across Tamil Nadu through legal, infrastructure, and corridor intelligence.',
  });
  const base = import.meta.env.BASE_URL;
  const pageRef = useRef<HTMLDivElement>(null);
  const additionsRef = useRef<HTMLDivElement>(null);
  useBhumexAnimations(additionsRef);
  useCountUp(pageRef);
  const { about } = content.shared;

  useLayoutEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const select = gsap.utils.selector(root);

      // 01. HERO SECTION — subtle masked heading reveal
      const hero = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      hero.fromTo(
        select('.ab-hero-title'),
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          opacity: 0,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.8,
          clearProps: 'clipPath,opacity',
        }
      );

      const heroLine = select('.ab-hero-line');
      if (heroLine.length) {
        hero.from(
          heroLine,
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 1.1,
            clearProps: 'transform,transformOrigin',
          },
          '-=0.75'
        );
      }

      hero.from(
        select('.ab-hero-sub'),
        {
          y: 10,
          opacity: 0,
          duration: 1.0,
          clearProps: 'transform,opacity',
        },
        '-=0.6'
      );

      // Reusable staggered fade-up animation (complete items, not children)
      const fadeUpGroup = (
        containerSelector: string,
        itemSelector: string,
        stagger = 0.08,
        distance = 20
      ) => {
        const container = root.querySelector(containerSelector);
        if (!container) return;

        const items = container.querySelectorAll(itemSelector);
        if (!items.length) return;

        const mobile = window.matchMedia('(max-width: 768px)').matches;
        if (mobile) {
          items.forEach((item) => {
            gsap.from(item, {
              opacity: 0,
              y: 12,
              duration: 0.55,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                once: true,
              },
            });
          });
          return;
        }

        gsap.from(items, {
          opacity: 0,
          y: distance,
          duration: 0.7,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            once: true,
          },
        });
      };

      // 02. SERVICES SECTION
      fadeUpGroup('.ab-services-grid', '.ab-service-col', 0.09, 20);

      // 03. EXISTING SECTION HEADINGS
      select('.ab-rule-title').forEach((heading: HTMLElement) => {
        gsap.from(heading, {
          opacity: 0,
          y: 12,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 04. TRADITIONAL VS BHUMEX CARDS (simultaneous card fade)
      const compareWrap = root.querySelector('.ab-compare');
      if (compareWrap) {
        const cards = compareWrap.querySelectorAll('.ab-compare-card');
        if (cards.length) {
          gsap.from(cards, {
            opacity: 0,
            y: 28,
            duration: 1.1,
            stagger: 0,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: compareWrap,
              start: 'top 72%',
              once: true,
            },
          });
        }
      }

      // 05. INDUSTRY INTELLIGENCE
      fadeUpGroup('.ab-intel-grid', '.ab-intel-col', 0.08, 18);

      // 06. INFORMATION CALLOUT
      select('.ab-callout').forEach((element: HTMLElement) => {
        gsap.fromTo(
          element,
          {
            clipPath: 'inset(0% 100% 0% 0%)',
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // 07. INDUSTRIAL AERIAL IMAGE
      select('.ab-aerial-wrap img').forEach((image: HTMLElement) => {
        gsap.fromTo(
          image,
          {
            clipPath: 'inset(0% 100% 0% 0%)',
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: image,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });

      // 08. INDUSTRY LIST
      fadeUpGroup('.ab-sector-list', '.ab-sector-row', 0.1, 16);

      // 09. BOTTOM STATISTICAL CARDS — vertical image mask reveal
      select('.ab-stat-photo').forEach((image: HTMLElement) => {
        gsap.fromTo(
          image,
          {
            clipPath: 'inset(100% 0% 0% 0%)',
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.05,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: image,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // 10. STATISTICAL CARD CONTENT
      select('.ab-stat-body').forEach((body: HTMLElement) => {
        gsap.from(body, {
          opacity: 0,
          y: 16,
          duration: 0.7,
          delay: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: body,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 11. PRESENCE MAP POP-UP
      root.querySelectorAll('.ab-presence-map').forEach((mapEl) => {
        gsap.from(mapEl, {
          scale: 0.72,
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'back.out(1.6)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: mapEl,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 12. BOTTOM WAVE
      root.querySelectorAll('.ab-wave').forEach((wave) => {
        gsap.from(wave, {
          opacity: 0,
          duration: 1,
          ease: 'power2.out',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: wave,
            start: 'top 98%',
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="ab-page" ref={pageRef}>
      {/* 1. Hero */}
      <section className="ab-hero">
        <img
          className="ab-hero-img"
          src={`${base}about-hero.webp`}
          alt="Modern industrial facility"
        />
        <div className="ab-hero-content">
          <h1 className="ab-hero-title">
            End-to-End
            <br />
            Industrial Expansion
            <br />
            Solutions
          </h1>
          <div className="ab-hero-subwrap">
            <span className="ab-hero-line" aria-hidden="true" />
            <p className="ab-hero-sub">One platform. Every service. Zero gaps.</p>
          </div>
        </div>
      </section>

      {/* 2. 01–05 Capabilities strip */}
      <section className="ab-services">
        <div className="ab-inner">
          <div className="ab-services-grid">
            {SERVICES_ECOSYSTEM.map(([num, title, desc]) => (
              <div key={num} className="ab-service-col">
                <span
                  className="ab-num-lg"
                  data-target={String(parseInt(num, 10))}
                  data-pad="2"
                >
                  {num}
                </span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="ab-inner">
        {/* 3. Model comparison */}
        <h2 className="ab-rule-title">Traditional Model vs. Bhumex Model</h2>
        <div className="ab-compare">
          <article className="ab-compare-card">
            <span className="ab-compare-tag">+ Traditional Model</span>
            <div className="ab-compare-media">
              <img
                src={`${base}model-traditional.webp`}
                alt="Traditional speculative industrial land development"
              />
            </div>
            <h4>Traditional Model</h4>
            <p>
              Land → Development → Marketing → Buyer Search. Starts with land acquisition without confirmed tenants,
              processes on assumptions, and relies on reactive buyer search.
            </p>
          </article>
          <article className="ab-compare-card">
            <span className="ab-compare-tag">+ BhumeX Model</span>
            <div className="ab-compare-media">
              <img
                src={`${base}model-bhumex.webp`}
                alt="BhumeX intelligence-led enterprise land alignment"
              />
            </div>
            <h4>BhumeX Model</h4>
            <p>
              Expansion Demand → Intelligence → Strategic Land Identification → Enterprise Alignment. Identifies demand
              signals first and aligns the complete process to enterprise criteria.
            </p>
          </article>
        </div>

        {/* 4. Intelligence Database */}
        <h2 className="ab-rule-title">Industry Requirement Intelligence Database</h2>
        <div className="ab-intel-grid">
          {INTELLIGENCE_DB.map(([num, title, desc], i) => (
            <div key={num} className="ab-intel-col">
              <span className="ab-intel-icon">
                <IntelIcon index={i} />
              </span>
              <span className="ab-intel-num">{num}</span>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>

        {/* 5. Integration Callout */}
        <div className="ab-callout">
          <strong>Every Mega Industry Expansion Needs:</strong> {INTEGRATION_LAYERS.join(' · ')}. Bhumex integrates
          all these layers into one strategic expansion platform.
        </div>

        {/* 6. Split Industries Showcase */}
        <section className="ab-sectors-split">
          <div className="ab-aerial-wrap">
            <img
              src={`${base}about-aerial.webp`}
              alt="Aerial view of industrial park and rail logistics corridor"
            />
          </div>
          <div className="ab-sector-list">
            {SUPPORTED_INDUSTRIES.map(([num, title, desc]) => (
              <div key={num} className="ab-sector-row">
                <span className="ab-sector-num">{num}</span>
                <div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Bottom 2-Column Editorial Stat Cards */}
        <section className="ab-stats-grid">
          <article className="ab-stat-card">
            <img
              className="ab-stat-photo"
              src={`${base}about-tower.webp`}
              alt="Modern commercial glass tower"
            />
            <div className="ab-stat-body">
              <h3>India&apos;s Next Industrial Shift:</h3>
              <span className="ab-stat-big">$5 Trillion</span>
              <p>
                India&apos;s target economy size, with manufacturing expected to become one of the biggest growth
                engines driving this transformation.
              </p>
              <span className="ab-stat-accent">Tamil Nadu — India&apos;s Industrial Powerhouse</span>
              <span className="ab-stat-foot">
                35%+ Automotive Exports · 40%+ Electronics Exports · Top 3 Industrial GSDP State
              </span>
            </div>
          </article>

          <article className="ab-stat-card">
            <img
              className="ab-stat-photo"
              src={`${base}about-port.webp`}
              alt="Container port terminal cranes and freight logistics"
            />
            <div className="ab-stat-body">
              <h3>The Logistics Cost Opportunity</h3>
              <p style={{ marginTop: '0.65rem' }}>
                India currently spends 12–14% of GDP on logistics compared to ~8% in the USA and ~7–8% in Germany.
              </p>
              <span className="ab-stat-accent">
                Freight Optimisation · Margin Efficiency · Corridor Economics
              </span>
              <span className="ab-stat-foot">
                Future industrial geography will be decided by logistics efficiency.
              </span>
            </div>
          </article>
        </section>
      </div>

      {/* Selected About Us Additions: Who We Are, Portfolio in Numbers, Approach & Presence */}
      <div className="bx-page" ref={additionsRef}>
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">{about.eyebrow}</span>
            <HighlightHeading
              as="h2"
              className="bx-h2 bx-anim-text"
              text={about.heading}
              highlight={about.highlight}
              suffix={
                <TrendingUp
                  size={24}
                  strokeWidth={1.8}
                  className="inline-block align-middle"
                  style={{ marginLeft: '12px', color: '#78be20' }}
                  aria-hidden="true"
                />
              }
            />
            {about.paragraphs.map((p) => (
              <p className="bx-lead bx-anim-text" key={p} style={{ marginBottom: '1rem' }}>
                {p}
              </p>
            ))}
          </div>

          <StatsStrip stats={about.stats} />
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-split" style={{ alignItems: 'center' }}>
            <div className="bx-anim-text-group">
              <span className="bx-eyebrow bx-anim-text">OUR APPROACH</span>
              <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Workflow}>Five coordinated stages</HeadingIcon></h2>
              <ul className="bx-bullets bx-anim-text">
                {about.approachPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="bx-anim-text">
                <EditorialCta label="Explore our services" to="/services" />
              </div>
            </div>

            <div>
              <figure className="bx-media bx-media--contain bx-anim-image">
                <img
                  src="/assets/bhumex/graphics/project-stages.svg"
                  alt="Target months for acquisition 1–2, development 2–5, marketing 3–7, realisation 5–8 and closure 8–9."
                  width={1120}
                  height={650}
                  loading="lazy"
                />
              </figure>
              <p className="bx-caption">
                Illustrative execution schedule. Actual timing depends on approvals, due diligence and market conditions.
              </p>
            </div>
          </div>
        </section>

        <section className="bx-section bx-section--border">
          <div className="bx-split" style={{ alignItems: 'center' }}>
            <div>
              <figure
                className="bx-media bx-media--contain ab-presence-map"
                style={{
                  maxWidth: '400px',
                  margin: '0 auto',
                  borderRadius: '50%',
                  overflow: 'hidden',
                }}
              >
                <img
                  src="/assets/bhumex/web/regional-map.webp"
                  alt="Regional graphic marking the five BhumeX project locations in Tamil Nadu"
                  width={615}
                  height={922}
                  loading="lazy"
                  style={{ borderRadius: '50%', objectFit: 'cover' }}
                />
              </figure>
              <p className="bx-caption" style={{ textAlign: 'center' }}>
                Illustrative regional map across Tamil Nadu.
              </p>
            </div>

            <div className="bx-anim-text-group">
              <span className="bx-eyebrow bx-anim-text">OUR PRESENCE</span>
              <h2
                className="bx-h2 bx-anim-text md:whitespace-nowrap"
                style={{ fontSize: 'clamp(1.45rem, 2.25vw, 2.1rem)' }}
              >
                <HeadingIcon icon={MapPin}>Five strategic sites across Tamil Nadu</HeadingIcon>
              </h2>
              <p className="bx-lead bx-anim-text" style={{ marginBottom: '1.25rem' }}>
                Our portfolio spans Kunnavakkam, Pondur, Valasaivettikadu, Melnallathur and Mannur. Each project presents a different combination of land area, access and scope for expansion.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem 1.25rem', marginBottom: '1.75rem' }}>
                {content.properties.items.map((loc) => (
                  <Link
                    key={loc.slug}
                    to={`/properties/${loc.slug}`}
                    style={{ fontWeight: 600, fontSize: '0.92rem', color: '#5328c8', textDecoration: 'underline', textUnderlineOffset: '4px' }}
                  >
                    {loc.name} ({loc.acres})
                  </Link>
                ))}
              </div>
              <div className="bx-anim-text">
                <EditorialCta label="Explore our properties" to="/properties" />
              </div>
            </div>
          </div>
        </section>
      </div>

      <svg
        className="ab-wave"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,58 C320,115 680,10 1060,72 C1260,104 1360,78 1440,48 L1440,120 L0,120 Z"
          fill="#eee5d3"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}
