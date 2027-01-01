import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Layers, MapPinned, Ruler } from 'lucide-react';
import ClosingCta from '../components/common/ClosingCta';
import { HeadingIcon } from '../components/common/HeadingIcon';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../routes/paths';
import '../components/common/EditorialStyles.css';

const HIGHLIGHTS = [
  ['Corridor & Access Audit', 'Evaluate highway connectivity, 40 ft and 60 ft approach roads, and heavy-freight turning geometry.'],
  ['Usable Area Mapping', 'Separate gross parcel extent from net buildable area after internal roads, setbacks, and drainage.'],
  ['Utility & Water Check', 'Assess power availability, water sourcing, and terrain levelling requirements before commitment.'],
  ['Survey & Title Readiness', 'Cross-check FMB sketches, patta, chitta, and encumbrance history alongside physical site boundaries.'],
];

export default function FeasibilityStudiesPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useBhumexAnimations(pageRef);
  usePageMeta({
    title: 'Feasibility Studies — Industrial Land Assessment | BhumeX',
    description:
      'Pre-acquisition industrial land feasibility studies across Tamil Nadu covering access roads, usable acreage, utilities, and survey reconciliation.',
  });

  return (
    <div ref={pageRef} className="bx-page">
      {/* 1. ARCHITECTURAL SPLIT HERO (DISTINCT FROM FULL-BLEED DARK HERO) */}
      <section className="bx-fs-hero">
        <div className="bx-fs-hero__grid">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">LAND SERVICES · FEASIBILITY STUDIES</span>
            <h1 className="bx-h1 bx-anim-text">
              Validate the ground <em>before capital moves.</em>
            </h1>
            <p className="bx-lead bx-anim-text">
              BhumeX feasibility studies combine corridor connectivity, usable-acreage calculation, utility readiness,
              and revenue-record verification so industrial expansion decisions rest on verified facts.
            </p>
          </div>
          <figure className="bx-media bx-media--photo bx-media--cover bx-anim-image" style={{ borderRadius: '14px' }}>
            <img
              src={`${import.meta.env.BASE_URL}about-aerial.webp`}
              alt="Aerial view of Tamil Nadu industrial corridor for feasibility evaluation"
            />
          </figure>
        </div>
      </section>

      {/* 2. OVERVIEW */}
      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group" style={{ maxWidth: '48rem' }}>
          <span className="bx-eyebrow bx-anim-text">OVERVIEW</span>
          <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Ruler}>Why pre-acquisition feasibility saves months</HeadingIcon></h2>
          <p className="bx-lead bx-anim-text">
            Raw acreage figures rarely tell the full story. Internal road widths, excluded private holdings, ponds or
            drainage channels, and statutory setbacks directly determine how much buildable footprint a plant or
            warehouse actually gets.
          </p>
        </div>
      </section>

      {/* 3. KEY HIGHLIGHTS (4-COLUMN ICON CARDS) */}
      <section className="bx-section bx-section--tint bx-section--border">
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow bx-anim-text">KEY HIGHLIGHTS</span>
          <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Layers}>Four pillars of every BhumeX study</HeadingIcon></h2>
        </div>
        <div className="bx-grid-2 bx-anim-card-group" style={{ marginTop: '2rem' }}>
          {HIGHLIGHTS.map(([title, desc], idx) => (
            <article className="bx-card bx-anim-card" key={title}>
              <div className="bx-card-meta">
                <span>0{idx + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. DETAILED INFORMATION (ALTERNATING IMAGE + TEXT) */}
      <section className="bx-section bx-section--border">
        <div className="bx-split" style={{ alignItems: 'center' }}>
          <figure className="bx-media bx-media--photo bx-media--cover bx-anim-image">
            <img
              src={`${import.meta.env.BASE_URL}mannur-connected-layout.webp`}
              alt="Connected industrial parcel layout showing road geometry and plot divisions"
              loading="lazy"
            />
          </figure>
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">TECHNICAL EVALUATION</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={MapPinned}>From conceptual layout to surveyed certainty</HeadingIcon></h2>
            <ul className="jll-bullets bx-anim-text" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
              <li>Reconcile conceptual subdivisions against FMB sketches and total-station surveys</li>
              <li>Verify approach-road width (40 ft / 60 ft) for heavy industrial freight movement</li>
              <li>Map existing water bodies, private exclusions, and phased expansion boundaries</li>
              <li>Confirm zoning classification and statutory conversion timelines early</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. RELATED SERVICES & 3D EXPERIENCE */}
      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow bx-anim-text">EXPLORE FURTHER</span>
          <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Compass}>Related capabilities &amp; 3D site explorer</HeadingIcon></h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 1.75rem', marginTop: '1.5rem' }}>
          <Link to={paths.land3d} className="bx-cta">
            <span>Experience Sites in 3D</span>
            <span className="bx-cta__arrow" aria-hidden="true">→</span>
          </Link>
          <Link to={paths.zoningApprovals} className="bx-cta">
            <span>Zoning &amp; Approvals</span>
            <span className="bx-cta__arrow" aria-hidden="true">→</span>
          </Link>
          <Link to={paths.landAcquisition} className="bx-cta">
            <span>Land Acquisition</span>
            <span className="bx-cta__arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* 6. CLOSING */}
      <ClosingCta
        eyebrow="FEASIBILITY DESK"
        headline="Evaluate your target Tamil Nadu parcel with technical clarity."
      />

      <style>{styles}</style>
    </div>
  );
}

const styles = `
.bx-fs-hero {
  background: #f6f8fc;
  padding: clamp(6.5rem, 10vw, 8.5rem) clamp(1.25rem, 5vw, 3.5rem) clamp(3.25rem, 6vw, 5rem);
  border-bottom: 1px solid #d9dfe9;
}

.bx-fs-hero__grid {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;
}

@media (max-width: 860px) {
  .bx-fs-hero__grid {
    grid-template-columns: 1fr;
  }
}
`;
