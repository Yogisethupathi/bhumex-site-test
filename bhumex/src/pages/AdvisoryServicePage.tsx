import { useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight, Building2, ClipboardCheck, Compass, Layers } from 'lucide-react';
import ClosingCta from '../components/common/ClosingCta';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../routes/paths';
import '../components/common/EditorialStyles.css';

interface AdvisoryContent {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  overviewImage: string;
  overviewImageAlt: string;
  overviewTitle: string;
  overviewBody: string;
  overviewPoints: string[];
  detailImage: string;
  detailImageAlt: string;
  highlights: [string, string, string][];
  details: [string, string][];
  relatedLinks: { label: string; to: string }[];
  closingHeadline: string;
}

const ADVISORY_DATA: Record<string, AdvisoryContent> = {
  'transaction-advisory': {
    slug: 'transaction-advisory',
    eyebrow: 'ADVISORY & SERVICES · 01',
    title: 'Transaction Advisory',
    subtitle:
      'Structured industrial land acquisition, outright sale coordination, and joint venture structuring across Tamil Nadu’s key manufacturing corridors.',
    heroImage: '/service-strategic.webp',
    overviewImage: '/about-1.webp',
    overviewImageAlt: 'BhumeX transaction advisory team reviewing industrial land plans',
    overviewTitle: 'From parcel identification to clean registration',
    overviewBody:
      'BhumeX aligns industrial buyers, institutional investors, and landowners around verified title, realistic corridor pricing, and clear execution milestones.',
    overviewPoints: [
      'Requirement brief translated into a curated corridor shortlist',
      'Direct negotiation and transparent commercial benchmarking',
      'Outright purchase, phased buyout, or joint venture structuring',
      'Coordinated documentation through final registration',
    ],
    detailImage: '/mannur.webp',
    detailImageAlt: 'Aerial view of Mannur industrial land corridor in Tamil Nadu',
    highlights: [
      ['01', 'Requirement Alignment', 'Match acreage, approach-road width, and corridor connectivity to your operational brief.'],
      ['02', 'Commercial Structuring', 'Evaluate outright purchase, phased acquisition, or joint venture models with transparent terms.'],
      ['03', 'Single-Window Closure', 'Coordinate negotiation, documentation, and registration milestones with full visibility.'],
    ],
    details: [
      ['Corridor Coverage', 'Active advisory across Mannur (137 Acres), Kunnavakkam & Varanavasi (200 Acres), Valasaivettikadu (105 Acres), and Melnallathur (68 Acres).'],
      ['Diligence-First Approach', 'Title history, encumbrance checks, and revenue records are reviewed prior to commercial commitment.'],
      ['Landowner & Buyer Alignment', 'Structured agreements that protect capital deployment timelines and clear handover conditions.'],
    ],
    relatedLinks: [
      { label: 'Explore Land Acquisition', to: paths.landAcquisition },
      { label: 'Explore Joint Ventures', to: paths.jointVentures },
      { label: 'View Properties Portfolio', to: paths.properties },
    ],
    closingHeadline: 'Structure your next industrial land transaction with confidence.',
  },
  'valuation-consulting': {
    slug: 'valuation-consulting',
    eyebrow: 'ADVISORY & SERVICES · 02',
    title: 'Valuation & Consulting',
    subtitle:
      'Corridor benchmarking, usable-acreage assessment, and site-selection consulting grounded in Tamil Nadu industrial land realities.',
    heroImage: '/service-legal.webp',
    overviewImage: '/about-2.webp',
    overviewImageAlt: 'Industrial corridor and logistics benchmarking view',
    overviewTitle: 'Decision-ready intelligence before capital moves',
    overviewBody:
      'Understanding gross versus net usable acreage, approach-road capacity, and corridor demand prevents costly surprises during expansion planning.',
    overviewPoints: [
      'Gross vs. net buildable acreage evaluation before commitment',
      'Approach road width, power, and water feasibility checks',
      'Corridor comparison across Sriperumbudur, Oragadam & Chengalpattu',
      'Objective price benchmarking across contiguous industrial parcels',
    ],
    detailImage: '/about-aerial.webp',
    detailImageAlt: 'Aerial view of Tamil Nadu industrial infrastructure and highway access',
    highlights: [
      ['01', 'Corridor Benchmarking', 'Compare industrial land positioning across Sriperumbudur, Oragadam, Chengalpattu, and Thiruvallur belts.'],
      ['02', 'Usable Area Analysis', 'Account for internal roads, setbacks, drainage, and utility corridors early in feasibility planning.'],
      ['03', 'Sector Fit Assessment', 'Evaluate site suitability for heavy manufacturing, Grade-A warehousing, or multi-tenant parks.'],
    ],
    details: [
      ['Survey Reconciliation', 'Reconcile conceptual layouts against patta, chitta, and FMB sketches to confirm net buildable extent.'],
      ['Growth Corridor Insights', 'Grounded in infrastructure connectivity including GST Road (NH 45), Chennai–Bengaluru corridor, and port access.'],
      ['Risk-Adjusted Recommendations', 'Identify private land exclusions, drainage channels, or zoning gaps before capital allocation.'],
    ],
    relatedLinks: [
      { label: 'Explore Zoning & Approvals', to: paths.zoningApprovals },
      { label: 'Read Market Insights', to: paths.insights },
      { label: 'View Properties Portfolio', to: paths.properties },
    ],
    closingHeadline: 'Benchmark your target industrial corridor with clarity.',
  },
  'project-management': {
    slug: 'project-management',
    eyebrow: 'ADVISORY & SERVICES · 03',
    title: 'Project Management',
    subtitle:
      'Coordinated land preparation, internal road networks, boundary infrastructure, and milestone-driven delivery from raw ground to build-ready sites.',
    heroImage: '/service-infra.webp',
    overviewImage: '/service1.webp',
    overviewImageAlt: 'Industrial park construction and site infrastructure development',
    overviewTitle: 'Turning raw holdings into operational industrial ground',
    overviewBody:
      'BhumeX manages site levelling, fencing, internal roads, drainage, and utility readiness so your engineering and construction teams can start without delay.',
    overviewPoints: [
      'Site levelling, perimeter demarcation, and boundary walls',
      '40 ft and 60 ft internal road network geometry',
      'Stormwater drainage, power, and water readiness planning',
      'Milestone tracking through to contractor-ready handover',
    ],
    detailImage: '/service2.webp',
    detailImageAlt: 'Prepared industrial site roads and boundary infrastructure',
    highlights: [
      ['01', 'Site Preparation', 'Structured earthwork, boundary demarcation, and perimeter security tailored to industrial layouts.'],
      ['02', 'Internal Infrastructure', 'Planned 40 ft and 60 ft internal road networks, stormwater drainage, and plot access geometry.'],
      ['03', 'Build-Ready Handover', 'Coordinated progression from acquisition and approvals through to contractor-ready handover.'],
    ],
    details: [
      ['Masterplan Execution', 'Translate conceptual plot layouts into phased civil and infrastructure workstreams.'],
      ['Interactive Visualization', 'Inspect parcel subdivisions and staged industrial development in our 3D Site Explorer.'],
      ['Contractor Readiness', 'Hand over graded plots with verified road access and utility corridors ready for plant construction.'],
    ],
    relatedLinks: [
      { label: 'Experience 3D Site Explorer', to: paths.land3d },
      { label: 'Explore Mannur 137 Acres', to: paths.land },
      { label: 'Explore All Services', to: paths.services },
    ],
    closingHeadline: 'Move from raw land to a build-ready industrial site.',
  },
  'asset-management': {
    slug: 'asset-management',
    eyebrow: 'ADVISORY & SERVICES · 04',
    title: 'Asset Management',
    subtitle:
      'Long-term stewardship, tenant-ready infrastructure positioning, and phased expansion planning for industrial landholdings in Tamil Nadu.',
    heroImage: '/about-dock.webp',
    overviewImage: '/about-3.webp',
    overviewImageAlt: 'Large-scale industrial facility and logistics asset management',
    overviewTitle: 'Protecting and compounding industrial land value',
    overviewBody:
      'Whether holding contiguous expansion acreage or managing multi-phase industrial parks, disciplined compliance, boundary integrity, and infrastructure readiness preserve long-term asset value.',
    overviewPoints: [
      'Ongoing boundary protection and updated revenue records',
      'Phase 1 operations paired with contiguous Phase 2 expansion reserves',
      'Internal road, drainage, and utility corridor maintenance',
      'Institutional readiness for OEM, logistics, and JV occupiers',
    ],
    detailImage: '/service3.webp',
    detailImageAlt: 'Industrial park asset management and logistics operations',
    highlights: [
      ['01', 'Boundary & Record Stewardship', 'Maintain clear demarcation, updated revenue records, and statutory compliance across holdings.'],
      ['02', 'Phased Expansion Readiness', 'Structure Phase 1 operations while preserving contiguous Phase 2 land for future capacity.'],
      ['03', 'Infrastructure Upkeep', 'Support road frontage, drainage, and utility readiness for incoming industrial occupiers.'],
    ],
    details: [
      ['Multi-Phase Planning', 'Ideal for large-footprint developments such as 200-acre phased campuses along Kunnavakkam–Varanavasi.'],
      ['Partnership Alignment', 'Supports landowners and institutional partners evaluating long-term industrial park performance.'],
      ['Compliance Continuity', 'Keep statutory filings, access rights, and land-use records audit-ready over the holding lifecycle.'],
    ],
    relatedLinks: [
      { label: 'Explore Kunnavakkam (200 Acres)', to: '/properties/kunnavakkam' },
      { label: 'Explore Joint Ventures', to: paths.jointVentures },
      { label: 'View Properties Portfolio', to: paths.properties },
    ],
    closingHeadline: 'Manage your industrial land assets for long-term resilience.',
  },
};

export default function AdvisoryServicePage({ fixedSlug }: { fixedSlug?: string }) {
  const { slug } = useParams();
  const key = fixedSlug ?? slug ?? '';
  const item = ADVISORY_DATA[key];
  const pageRef = useRef<HTMLDivElement>(null);

  useBhumexAnimations(pageRef, [key]);
  usePageMeta({
    title: item ? `${item.title} | BhumeX Services` : 'Services | BhumeX',
    description:
      item?.subtitle ||
      'Industrial land advisory, valuation, project management, and asset stewardship across Tamil Nadu with BhumeX.',
  });

  if (!item) {
    return <Navigate to={paths.services} replace />;
  }

  return (
    <div ref={pageRef}>
      {/* 1. CINEMATIC HERO */}
      <section className="bx-adv-hero">
        <img
          src={`${import.meta.env.BASE_URL}${item.heroImage.replace(/^\//, '')}`}
          alt={item.title}
          className="bx-adv-hero__img"
        />
        <div className="bx-adv-hero__scrim" aria-hidden="true" />
        <div className="bx-adv-hero__inner bx-anim-text-group">
          <span className="bx-adv-hero__eyebrow bx-anim-text">{item.eyebrow}</span>
          <h1 className="bx-adv-hero__title bx-anim-text">{item.title}</h1>
          <p className="bx-adv-hero__sub bx-anim-text">{item.subtitle}</p>
        </div>
      </section>

      <div className="bx-page">
        {/* 2. OVERVIEW (ALTERNATING IMAGE + BULLETS) */}
        <section className="bx-section bx-section--border">
          <div className="bx-split" style={{ alignItems: 'center' }}>
            <div className="bx-anim-text-group">
              <span className="bx-eyebrow bx-anim-text">OVERVIEW</span>
              <h2 className="bx-h2 bx-anim-text">
                <span className="inline-flex items-center gap-2.5">
                  <Compass size={18} strokeWidth={1.5} className="shrink-0 text-[#5328c8]" aria-hidden="true" />
                  <span>{item.overviewTitle}</span>
                </span>
              </h2>
              <p className="bx-lead bx-anim-text" style={{ marginTop: '0.85rem', marginBottom: '1.25rem' }}>
                {item.overviewBody}
              </p>
              <ul className="jll-bullets bx-anim-text" style={{ marginBottom: 0 }}>
                {item.overviewPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <figure className="bx-media bx-media--photo bx-media--cover bx-anim-image mx-auto w-full max-w-[520px]">
              <img
                src={`${import.meta.env.BASE_URL}${item.overviewImage.replace(/^\//, '')}`}
                alt={item.overviewImageAlt}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* 3. KEY HIGHLIGHTS */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group" style={{ marginBottom: '2.25rem' }}>
            <span className="bx-eyebrow bx-anim-text">KEY HIGHLIGHTS</span>
            <h2 className="bx-h2 bx-anim-text">
              <span className="inline-flex items-center gap-2.5">
                <Layers size={18} strokeWidth={1.5} className="shrink-0 text-[#5328c8]" aria-hidden="true" />
                <span>Core capabilities</span>
              </span>
            </h2>
          </div>
          <div className="bx-grid-3 bx-anim-card-group" style={{ marginTop: '2rem' }}>
            {item.highlights.map(([num, title, desc]) => (
              <article className="bx-card bx-anim-card" key={num}>
                <div className="bx-card-meta"><span>{num}</span></div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. DETAILED INFORMATION (IMAGE + NUMBERED STEPS) */}
        <section className="bx-section bx-section--border">
          <div className="bx-split" style={{ alignItems: 'center' }}>
            <figure className="bx-media bx-media--photo bx-media--cover bx-anim-image mx-auto w-full max-w-[520px]">
              <img
                src={`${import.meta.env.BASE_URL}${item.detailImage.replace(/^\//, '')}`}
                alt={item.detailImageAlt}
                loading="lazy"
              />
            </figure>

            <div>
              <div className="bx-anim-text-group">
                <span className="bx-eyebrow bx-anim-text">EXECUTION DETAILS</span>
                <h2 className="bx-h2 bx-anim-text">
                  <span className="inline-flex items-center gap-2.5">
                    <ClipboardCheck size={18} strokeWidth={1.5} className="shrink-0 text-[#5328c8]" aria-hidden="true" />
                    <span>How BhumeX delivers</span>
                  </span>
                </h2>
              </div>
              <div className="bx-num-list" style={{ marginTop: '1.75rem' }}>
                {item.details.map(([title, body], idx) => (
                  <article className="bx-num-row" key={title}>
                    <div className="bx-num">0{idx + 1}</div>
                    <div className="bx-anim-text-group">
                      <h3 className="bx-h2 bx-anim-text" style={{ fontSize: 'clamp(1.3rem, 2vw, 1.65rem)', marginBottom: '0.4rem' }}>
                        {title}
                      </h3>
                      <p className="bx-lead bx-anim-text" style={{ margin: 0 }}>{body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. RELATED PROPERTIES & SERVICES */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">EXPLORE FURTHER</span>
            <h2 className="bx-h2 bx-anim-text">
              <span className="inline-flex items-center gap-2.5">
                <Building2 size={18} strokeWidth={1.5} className="shrink-0 text-[#5328c8]" aria-hidden="true" />
                <span>Related services &amp; properties</span>
              </span>
            </h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 1.75rem', marginTop: '1.5rem' }}>
            {item.relatedLinks.map((lnk) => (
              <Link key={lnk.to} to={lnk.to} className="bx-cta">
                <span>{lnk.label}</span>
                <ArrowUpRight size={15} strokeWidth={1.75} className="bx-cta__arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        {/* 6. CLOSING CTA */}
        <ClosingCta eyebrow="WORK WITH BHUMEX" headline={item.closingHeadline} />
      </div>

      <style>{styles}</style>
    </div>
  );
}

const styles = `
.bx-adv-hero {
  position: relative;
  min-height: clamp(440px, 60vh, 580px);
  display: flex;
  align-items: flex-end;
  padding: clamp(6.5rem, 11vw, 8.5rem) clamp(1.25rem, 5vw, 4rem) clamp(3rem, 6vw, 4.75rem);
  overflow: hidden;
  background: #0c2230;
}

.bx-adv-hero__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.bx-adv-hero__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(12, 34, 48, 0.56) 0%,
    rgba(12, 34, 48, 0.72) 55%,
    rgba(12, 34, 48, 0.9) 100%
  );
}

.bx-adv-hero__inner {
  position: relative;
  z-index: 2;
  max-width: 1180px;
  width: 100%;
  margin: 0 auto;
}

.bx-adv-hero__eyebrow {
  display: inline-block;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #b5dc3f;
  margin-bottom: 0.85rem;
}

.bx-adv-hero__title {
  margin: 0 0 1rem;
  font-family: 'Times New Roman', Times, Georgia, serif;
  font-weight: 400;
  font-size: clamp(2.35rem, 4.8vw, 4.1rem);
  line-height: 1.06;
  letter-spacing: -0.025em;
  color: #ffffff;
  max-width: 18ch;
}

.bx-adv-hero__sub {
  margin: 0;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: clamp(0.98rem, 1.35vw, 1.15rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.86);
  max-width: 44rem;
}
`;
