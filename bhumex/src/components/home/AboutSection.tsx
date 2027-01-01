import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { paths } from '../../routes/paths';
import { useCountUp } from '../../hooks/useCountUp';
import LearnMoreButton from '../common/LearnMoreButton';

gsap.registerPlugin(ScrollTrigger);

const AUTO_DELAY = 5000;

const EXPLORE_ITEMS = [
  {
    tag: 'INDUSTRIAL EXPANSION',
    title: 'BhumeX accelerates Tamil Nadu’s industrial land corridors',
    desc: 'From Mannur and Thiruvallur to Cuddalore and Vikkravandi, we deliver title-cleared, zoning-approved land in 14 weeks.',
    image: 'explore-1.webp',
    to: paths.insights,
  },
  {
    tag: 'STRATEGIC SITES',
    title: 'Melnallathur & Valasaivetikadu: Ready for large-scale manufacturing',
    desc: 'Explore 80 to 105-acre contiguous industrial parcels positioned along high-growth logistics and automotive belts.',
    image: 'about-2.webp',
    to: paths.properties,
  },
];

export default function AboutSection() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const blockRef = useRef<HTMLElement>(null);
  useCountUp(blockRef);
  const current = EXPLORE_ITEMS[idx];

  // Independent GSAP ScrollTrigger directional mask + staggered text reveal per row
  useLayoutEffect(() => {
    const root = blockRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 769px)',
        mobile: '(max-width: 768px)',
      },
      (context) => {
        const { mobile } = context.conditions!;
        const rows = root.querySelectorAll<HTMLElement>('.jll-row');

        rows.forEach((row, index) => {
          const image = row.querySelector<HTMLElement>('.jll-media img');
          const content = row.querySelector<HTMLElement>('.jll-copy');
          if (!image || !content) return;

          const textElements = [
            content.querySelector('.jll-eyebrow'),
            content.querySelector('h2'),
            content.querySelector('p'),
            content.querySelector('.uiverse-anim-btn, .jll-btn'),
          ].filter((el): el is Element => el !== null);

          const imageOnLeft = index % 2 === 0;
          const initialClip = mobile
            ? 'inset(100% 0% 0% 0%)'
            : imageOnLeft
            ? 'inset(0% 100% 0% 0%)'
            : 'inset(0% 0% 0% 100%)';

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: mobile ? 'top 88%' : 'top 80%',
              once: true,
            },
          });

          // Directional image mask reveal
          tl.fromTo(
            image,
            { clipPath: initialClip },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: mobile ? 0.8 : 1.1,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
            },
            0
          );

          // Staggered text reveal (label, heading, paragraph, CTA)
          if (textElements.length) {
            tl.from(
              textElements,
              {
                opacity: 0,
                y: mobile ? 14 : 22,
                duration: mobile ? 0.55 : 0.7,
                stagger: 0.1,
                ease: 'power3.out',
                clearProps: 'opacity,transform',
              },
              0.25
            );
          }
        });
      },
      root
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      setIdx((i) => (i + 1) % EXPLORE_ITEMS.length);
    }, AUTO_DELAY);
    return () => window.clearTimeout(timer);
  }, [idx, paused]);
  return (
    <div className="about-home">
      <section className="about-block" ref={blockRef}>
        <div className="jll-row">
          <div className="jll-media">
            <img src={`${import.meta.env.BASE_URL}about-1.webp`} alt="BhumeX Strategic Land-Solution Platform" />
          </div>
          <div className="jll-copy">
            <span className="jll-eyebrow">STRATEGIC LAND-SOLUTION PLATFORM</span>
            <h2>
              BhumeX: Solving <span>expansion</span>, not just selling land
            </h2>
            <p style={{ marginBottom: '14px' }}>
              The real business is not selling land—it is solving expansion.
            </p>
            <ul className="jll-bullets">
              <li>Industrial Land Sourcing</li>
              <li>JV Partnerships &amp; Structuring</li>
              <li>Compliance &amp; Due Diligence</li>
              <li>Infrastructure Development</li>
            </ul>
            <Link to={paths.about} style={{ display: 'inline-block' }}>
              <LearnMoreButton className="uiverse-anim-btn" label="Discover our platform" />
            </Link>
          </div>
        </div>

        <div className="jll-row jll-row--reverse">
          <div className="jll-copy">
            <span className="jll-eyebrow">INDUSTRIAL EXPANSION ENGINE</span>
            <h2>
              Right parcel, zero risk, <span><span data-target="14">14</span>-week</span> delivery
            </h2>
            <p style={{ marginBottom: '14px' }}>
              End-to-end land execution engineered for certainty, compliance, and speed.
            </p>
            <ul className="jll-bullets">
              <li>What land? Right parcel for the right use case</li>
              <li>What risk? Title, zoning, and litigation—all cleared</li>
              <li>What speed? 14 weeks from brief to possession</li>
              <li>What cost? Market-benchmarked, zero overpayment</li>
            </ul>
            <Link to={paths.properties} style={{ display: 'inline-block' }}>
              <LearnMoreButton className="uiverse-anim-btn" label="Explore available sites" />
            </Link>
          </div>
          <div className="jll-media">
            <img src={`${import.meta.env.BASE_URL}about-2.webp`} alt="Industrial Expansion Engine" />
          </div>
        </div>

        <div className="jll-row">
          <div className="jll-media">
            <img src={`${import.meta.env.BASE_URL}about-3.webp`} alt="Why India Needs BhumeX" />
          </div>
          <div className="jll-copy">
            <span className="jll-eyebrow">WHY INDIA NEEDS BHUMEX</span>
            <h2>
              ₹<span data-target="18">18</span> Lakh Crore in <span>industrial land</span> by <span data-target="2030">2030</span>
            </h2>
            <p style={{ marginBottom: '14px' }}>
              India is entering its largest industrial expansion cycle since liberalization.
            </p>
            <ul className="jll-bullets">
              <li>Identifies high-growth corridors and strategic parcels</li>
              <li>Validates title, zoning, and statutory compliance</li>
              <li>Structures transparent, institutional land transactions</li>
              <li>Delivers accountable, expansion-ready land at scale</li>
            </ul>
            <Link to={paths.insights} style={{ display: 'inline-block' }}>
              <LearnMoreButton className="uiverse-anim-btn" label="Explore market insights" />
            </Link>
          </div>
        </div>
        <div
          className="explore-section"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="explore-head">
            <h3>
              More to <span>explore</span>
            </h3>
            <div className="explore-nav">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => setIdx((i) => (i - 1 + EXPLORE_ITEMS.length) % EXPLORE_ITEMS.length)}
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => setIdx((i) => (i + 1) % EXPLORE_ITEMS.length)}
              >
                ›
              </button>
            </div>
          </div>

          <div key={idx} className="explore-grid explore-grid--anim">
            <div className="jll-media">
              <img src={`${import.meta.env.BASE_URL}${current.image}`} alt={current.title} />
            </div>
            <div className="explore-card">
              <span className="jll-eyebrow">{current.tag}</span>
              <h4>{current.title}</h4>
              <p>{current.desc}</p>
              <Link to={current.to} style={{ display: 'inline-block', alignSelf: 'flex-start' }}>
                <LearnMoreButton className="uiverse-anim-btn" label="Read the article" />
              </Link>
            </div>
          </div>

          <div className="explore-progress" aria-label="Slide progress">
            {EXPLORE_ITEMS.map((item, i) => (
              <button
                key={item.title}
                type="button"
                className="explore-bar"
                aria-label={`Show slide ${i + 1}: ${item.title}`}
                onClick={() => setIdx(i)}
              >
                <span
                  key={`${i}-${idx}`}
                  className={`explore-bar__fill${i === idx ? ' is-active' : ''}${paused ? ' is-paused' : ''}`}
                  style={{ animationDuration: `${AUTO_DELAY}ms` }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
