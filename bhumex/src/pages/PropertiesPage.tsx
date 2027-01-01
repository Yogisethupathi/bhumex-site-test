import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { BarChart3, MapPin } from 'lucide-react';
import { paths } from '../routes/paths';
import content from '../data/bhumexContent.json';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import Select from '../components/common/Select';
import BhumexLoader from '../components/common/BhumexLoader';
import { HeadingIcon } from '../components/common/HeadingIcon';
import {
  EditorialCta,
  FaqSection,
  HighlightHeading,
  StatsStrip,
} from '../components/common/PagePrimitives';

const ScrollBasedVideoCom = lazy(() => import('../components/property/ScrollBasedVideoCom'));

const TYPE_OPTIONS = ['All types', 'Industrial', 'Manufacturing', 'Logistics'];
const SIZE_OPTIONS = ['Any size', 'Under 100 acres', '100–150 acres', '150+ acres'];

export default function PropertiesPage() {
  usePageMeta({
    title: 'Industrial Properties in Tamil Nadu | BhumeX',
    description:
      'Explore 560+ acres of industrial land across Mannur, Kunnavakkam, Melnallathur, Valasaivettikadu, and East Coast Road in Tamil Nadu.',
  });
  const [typeFilter, setTypeFilter] = useState('All types');
  const [sizeFilter, setSizeFilter] = useState('Any size');
  const pageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  useBhumexAnimations(pageRef);

  useLayoutEffect(() => {
    const root = introRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const texts = root.querySelectorAll<HTMLElement>('.prop-intro-text');
      if (texts.length) {
        gsap.from(texts, {
          opacity: 0,
          y: 28,
          duration: 1.5,
          delay: 0.25,
          stagger: 0.22,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            refreshPriority: -1,
            once: true,
          },
        });
      }

      const img = root.querySelector<HTMLElement>('.prop-intro-image');
      if (img) {
        gsap.fromTo(
          img,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.8,
            delay: 0.25,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: root,
              start: 'top 78%',
              refreshPriority: -1,
              once: true,
            },
          }
        );
      }
    }, introRef);

    return () => ctx.revert();
  }, []);

  const { properties, faqs, shared } = content;
  const propertyFaqs = faqs.filter((f) => f.category === 'Properties');

  const filteredItems = properties.items.filter((item) => {
    const cat = item.category.toLowerCase();
    const matchType =
      typeFilter === 'All types' ||
      (typeFilter === 'Industrial' && (cat.includes('industrial') || cat.includes('industry'))) ||
      (typeFilter === 'Manufacturing' && cat.includes('manufacturing')) ||
      (typeFilter === 'Logistics' && cat.includes('logistics'));

    const acres = item.numericAcres;
    const matchSize =
      sizeFilter === 'Any size' ||
      (sizeFilter === 'Under 100 acres' && acres < 100) ||
      (sizeFilter === '100–150 acres' && acres >= 100 && acres <= 150) ||
      (sizeFilter === '150+ acres' && acres > 150);

    return matchType && matchSize;
  });

  return (
    <>
      <ScrollBasedVideoCom />
      <div className="bx-page" ref={pageRef}>
      {/* SECTION 01 — INDUSTRIAL LAND PORTFOLIO */}
      <section className="bx-section">
        <div className="bx-split" ref={introRef} style={{ alignItems: 'center' }}>
          <div>
            <span className="bx-eyebrow prop-intro-text">{properties.eyebrow}</span>
            <HighlightHeading
              as="h1"
              className="bx-h1 prop-intro-text"
              text={properties.heading}
              highlight={properties.highlight}
            />
            <p className="bx-lead prop-intro-text">{properties.intro}</p>
          </div>
          <figure className="bx-media bx-media--contain prop-intro-image" style={{ display: 'flex', justifyContent: 'center', background: 'transparent' }}>
            <img
              src={`${import.meta.env.BASE_URL}assets/bhumex/web/bhumex-mascot.webp`}
              alt="BhumeX mascot welcoming visitors"
              style={{ maxHeight: '340px', width: 'auto', objectFit: 'contain' }}
            />
          </figure>
        </div>

        <StatsStrip stats={properties.stats} />
      </section>

      {/* SECTION 02 — FEATURED PROPERTIES */}
      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group" style={{ marginBottom: '1.5rem' }}>
          <span className="bx-eyebrow bx-anim-text">FEATURED SITES</span>
          <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={MapPin}>Five industrial land proposals</HeadingIcon></h2>
        </div>

        <div className="bx-filter-bar">
          <Select
            label="Property type"
            value={typeFilter}
            options={TYPE_OPTIONS}
            onChange={setTypeFilter}
          />
          <Select
            label="Land size"
            value={sizeFilter}
            options={SIZE_OPTIONS}
            onChange={setSizeFilter}
          />
        </div>

        {filteredItems.length === 0 ? (
          <p className="bx-lead" style={{ padding: '2rem 0' }}>
            No sites match those filters. Try selecting &ldquo;All types&rdquo; or &ldquo;Any size&rdquo;.
          </p>
        ) : (
        <div className="bx-grid-2 bx-anim-card-group">
          {filteredItems.map((item) => (
            <article className="bx-card bx-anim-card" key={item.slug}>
              <figure className="bx-media bx-media--contain bx-anim-image">
                <img
                  src={item.asset}
                  alt={item.assetAlt}
                  loading="lazy"
                  style={{ aspectRatio: '16 / 10' }}
                />
              </figure>
              <div className="bx-card-meta">
                <span>{item.acres}</span>
                <span>{item.category}</span>
              </div>
              <h3>{item.name}</h3>
              <p style={{ fontSize: '0.84rem', fontWeight: 600, color: '#102336', marginBottom: '0.5rem', flex: 'none' }}>
                {item.location}
              </p>
              <p>{item.shortDescription}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem' }}>
                <EditorialCta label={`Explore ${item.name}`} to={`/properties/${item.slug}`} />
                <Link
                  to={paths.land3d}
                  state={{ siteSlug: item.slug, returnTo: paths.properties }}
                  className="bx-cta"
                >
                  <span>Experience in 3D</span>
                  <span className="bx-cta__arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        )}
      </section>

      {/* SECTION 03 — PROPERTY COMPARISON */}
      <section className="bx-section bx-section--border">
        <div className="bx-split">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">PORTFOLIO COMPARISON</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={BarChart3}>{properties.comparisonHeading}</HeadingIcon></h2>
            <p className="bx-lead bx-anim-text">
              Compare acreage, corridor location and potential industrial applications across all five BhumeX sites.
            </p>
          </div>
          <div>
            <figure className="bx-media bx-media--contain bx-anim-image">
              <img
                src={properties.comparisonAsset}
                alt={properties.comparisonAlt}
                width={1120}
                height={650}
                loading="lazy"
              />
            </figure>
            <p className="bx-caption">{properties.comparisonCaption}</p>
          </div>
        </div>

        <div className="bx-table-wrap">
          <table className="bx-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Location</th>
                <th>Acreage</th>
                <th>Potential industrial application</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {properties.items.map((item) => (
                <tr key={item.slug}>
                  <td><strong>{item.name}</strong></td>
                  <td>{item.location}</td>
                  <td>{item.acres}</td>
                  <td>{item.category}</td>
                  <td>
                    <Link to={`/properties/${item.slug}`} className="bx-cta" style={{ paddingBottom: '3px', fontSize: '0.85rem' }}>
                      <span>View property</span>
                      <span className="bx-cta__arrow" aria-hidden="true">→</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="bx-caption" style={{ marginTop: '1.25rem' }}>{shared.publicationNote}</p>
      </section>

      {/* SECTION 05 — PROPERTY FAQS */}
      <FaqSection title="Property questions & due diligence" items={propertyFaqs} />
    </div>
    </>
  );
}
