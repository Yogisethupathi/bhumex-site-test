import { useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Building2, Layers, MapPin } from 'lucide-react';
import ClosingCta from '../components/common/ClosingCta';
import { HeadingIcon } from '../components/common/HeadingIcon';
import ParcelDeckCarousel from '../components/property/ParcelDeckCarousel';
import content from '../data/bhumexContent.json';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../routes/paths';
import '../components/common/EditorialStyles.css';

interface CategorySpec {
  slug: string;
  variant: 'cinematic' | 'split-ivory' | 'band-dark' | 'editorial-clean';
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  overviewTitle: string;
  overviewBody: string;
  highlights: [string, string][];
  siteSlugs: string[];
  closingHeadline: string;
}

const CATEGORIES: Record<string, CategorySpec> = {
  'grade-a-offices': {
    slug: 'grade-a-offices',
    variant: 'cinematic',
    eyebrow: 'FEATURED LISTINGS · GRADE-A OFFICES',
    title: 'Institutional & Commercial Campuses',
    subtitle:
      'Strategic land parcels positioned along Tamil Nadu’s arterial highways for corporate campuses, R&D centres, and institutional hubs.',
    heroImage: '/grade-a-offices-hero.webp',
    overviewTitle: 'Contiguous frontage along high-growth corridors',
    overviewBody:
      'Large-footprint parcels in Kunnavakkam, Mannur, and Melnallathur support corporate offices, training centres, and integrated commercial campuses subject to statutory approvals.',
    highlights: [
      ['Road Frontage', 'Direct access to 40 ft and 60 ft internal roads and highway connectors.'],
      ['Phased Expansion', '200-acre phased structures allow immediate Phase 1 setup with reserved expansion.'],
      ['Verified Records', 'Title, encumbrance, patta, and zoning reviewed prior to commercial commitment.'],
    ],
    siteSlugs: ['kunnavakkam', 'mannur'],
    closingHeadline: 'Explore institutional-grade commercial parcels with BhumeX.',
  },
  'industrial-parks': {
    slug: 'industrial-parks',
    variant: 'cinematic',
    eyebrow: 'FEATURED LISTINGS · INDUSTRIAL PARKS',
    title: 'Planned Industrial Parks & Multi-Plot Estates',
    subtitle:
      'Contiguous 68 to 200-acre industrial sites across Mannur, Kunnavakkam, Valasaivettikadu, and Melnallathur.',
    heroImage: '/industrial-parks-hero.webp',
    overviewTitle: 'Engineered for manufacturing, MSME clusters, and supplier ecosystems',
    overviewBody:
      'BhumeX structures multi-plot subdivisions with planned 40 ft and 60 ft internal road networks, clear parcel boundaries, and interactive 3D masterplan previews.',
    highlights: [
      ['Nine-Plot Mannur Plan', '137 acres subdivided into nine industrial plots from 10 to 20.6 acres.'],
      ['Phased 200-Acre Campus', 'Kunnavakkam–Varanavasi organised into two 100-acre phases along a 60 ft road.'],
      ['Interactive 3D Explorer', 'Inspect tree cover, boundaries, roads, and staged development in real-time 3D.'],
    ],
    siteSlugs: ['mannur', 'kunnavakkam', 'melnallathur', 'valasaivettikadu'],
    closingHeadline: 'Walk our industrial park masterplans in 3D or on site.',
  },
  'retail-spaces': {
    slug: 'retail-spaces',
    variant: 'editorial-clean',
    eyebrow: 'FEATURED LISTINGS · RETAIL & COMMERCIAL',
    title: 'Commercial & Highway-Facing Land Parcels',
    subtitle:
      'High-visibility on-road land opportunities suited for commercial support hubs, experience centres, and mixed-format developments.',
    heroImage: '/ecr.webp',
    overviewTitle: 'Frontage-driven sites along active corridors',
    overviewBody:
      'From East Coast Road’s seven development possibilities to on-road industrial-commercial parcels, BhumeX evaluates access and zoning clarity upfront.',
    highlights: [
      ['East Coast Road Potential', 'Positioned for destination hospitality, experience centres, and commercial formats.'],
      ['On-Road Visibility', 'Direct highway and arterial road access for commercial and customer-facing facilities.'],
      ['Zoning Clarity', 'Land-use verification and statutory approval mapping before capital commitment.'],
    ],
    siteSlugs: ['pondur', 'melnallathur'],
    closingHeadline: 'Discuss highway-facing commercial land opportunities.',
  },
  office: {
    slug: 'office',
    variant: 'band-dark',
    eyebrow: 'PROPERTY TYPE · OFFICE',
    title: 'Corporate & Technology Campus Land',
    subtitle:
      'Well-connected Tamil Nadu landholdings suited for corporate headquarters, engineering centres, and institutional offices.',
    heroImage: '/about-1.webp',
    overviewTitle: 'Designed for long-term enterprise presence',
    overviewBody:
      'Access to Chennai’s manufacturing and technology corridors enables integrated office and R&D campuses alongside operational facilities.',
    highlights: [
      ['Corridor Connectivity', 'Proximity to Sriperumbudur, Oragadam, and Chennai arterial highways.'],
      ['Scalable Footprints', 'Plots ranging from 50-acre standalone sites to 200-acre phased campuses.'],
      ['Single-Window Delivery', 'Coordinated sourcing, legal diligence, and infrastructure preparation.'],
    ],
    siteSlugs: ['kunnavakkam', 'pondur'],
    closingHeadline: 'Plan your corporate campus ground with BhumeX.',
  },
  'industrial-logistics': {
    slug: 'industrial-logistics',
    variant: 'cinematic',
    eyebrow: 'PROPERTY TYPE · INDUSTRIAL & LOGISTICS',
    title: 'Manufacturing, Warehousing & Logistics Land',
    subtitle:
      '560+ acres across five strategic Tamil Nadu corridors engineered for heavy freight, Grade-A warehousing, and plant setup.',
    heroImage: '/about-dock.webp',
    overviewTitle: 'Built for heavy freight and supply-chain velocity',
    overviewBody:
      'Every parcel is evaluated for 40 ft and 60 ft road geometry, contiguous buildable area, and proximity to OEMs such as Hyundai Glovis and Caterpillar.',
    highlights: [
      ['Valasaivettikadu (105 Acres)', 'Adjoining Ecobox and 3 km from Hyundai Glovis with 40 ft road frontage.'],
      ['Melnallathur (68 Acres)', 'Opposite Caterpillar India Pvt. Ltd. Gate No. 2 with six labelled parcels.'],
      ['Mannur (137 Acres)', 'Nine connected industrial plots served by 60 ft internal roads.'],
    ],
    siteSlugs: ['valasaivettikadu', 'melnallathur', 'mannur', 'pondur'],
    closingHeadline: 'Shortlist logistics-ready land across Tamil Nadu.',
  },
  residential: {
    slug: 'residential',
    variant: 'split-ivory',
    eyebrow: 'PROPERTY TYPE · PLOTTED & TOWNSHIP',
    title: 'Plotted Development & Township Land',
    subtitle:
      'Structured land aggregation and joint venture frameworks for residential layouts and integrated township parcels.',
    heroImage: '/about-3.webp',
    overviewTitle: 'From fragmented holdings to planned layouts',
    overviewBody:
      'BhumeX brings title verification, FMB reconciliation, DTCP/CMDA approval roadmaps, and joint venture structuring to large residential and mixed landholdings.',
    highlights: [
      ['Contiguous Aggregation', 'Consolidate scattered holdings into clean, well-proportioned layout footprints.'],
      ['Approval Readiness', 'Patta, chitta, EC, and layout approval pathways mapped before development.'],
      ['JV Partnerships', 'Transparent area-share or revenue-share structures for landowners and developers.'],
    ],
    siteSlugs: ['pondur', 'mannur'],
    closingHeadline: 'Structure a plotted or township land partnership.',
  },
  'mixed-use': {
    slug: 'mixed-use',
    variant: 'editorial-clean',
    eyebrow: 'PROPERTY TYPE · MIXED-USE',
    title: 'Integrated Industrial & Commercial Zones',
    subtitle:
      'Multi-use land proposals combining manufacturing, logistics, commercial support, and institutional infrastructure.',
    heroImage: '/service3.webp',
    overviewTitle: 'Flexible masterplans for multi-phase growth',
    overviewBody:
      'Large contiguous landbanks across Kunnavakkam and East Coast Road support integrated campuses where industrial, commercial, and support uses coexist.',
    highlights: [
      ['Multi-Phase Zoning', 'Separate operational, commercial, and support zones within one masterplan.'],
      ['Internal Road Geometry', 'Planned 40 ft and 60 ft spine roads connecting distinct development blocks.'],
      ['3D Masterplan Inspection', 'Visualise parcel boundaries and development progression in interactive 3D.'],
    ],
    siteSlugs: ['kunnavakkam', 'valasaivettikadu'],
    closingHeadline: 'Explore integrated mixed-use land possibilities.',
  },
};

export default function PropertyCategoryPage({ fixedSlug }: { fixedSlug?: string }) {
  const { slug } = useParams();
  const key = fixedSlug ?? slug ?? '';
  const spec = CATEGORIES[key];
  const pageRef = useRef<HTMLDivElement>(null);

  useBhumexAnimations(pageRef, [key]);
  usePageMeta({
    title: spec ? `${spec.title} | BhumeX Properties` : 'Properties | BhumeX',
    description: spec?.subtitle || 'Explore industrial and commercial land parcels across Tamil Nadu.',
  });

  if (!spec) {
    return <Navigate to={paths.properties} replace />;
  }

  const sites = content.properties.items.filter((p) => spec.siteSlugs.includes(p.slug));

  return (
    <div ref={pageRef} className={`bx-pcat bx-pcat--${spec.variant}`}>
      {/* 1. HERO */}
      <section className="bx-pcat-hero">
        <img
          src={`${import.meta.env.BASE_URL}${spec.heroImage.replace(/^\//, '')}`}
          alt={spec.title}
          className="bx-pcat-hero__img"
        />
        <div className="bx-pcat-hero__scrim" aria-hidden="true" />
        <div className="bx-pcat-hero__inner bx-anim-text-group">
          <span className="bx-pcat-hero__eyebrow bx-anim-text">{spec.eyebrow}</span>
          <h1 className="bx-pcat-hero__title bx-anim-text">{spec.title}</h1>
          <p className="bx-pcat-hero__sub bx-anim-text">{spec.subtitle}</p>
        </div>
      </section>

      <div className="bx-page">
        {/* 2. OVERVIEW */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group" style={{ maxWidth: '48rem' }}>
            <span className="bx-eyebrow bx-anim-text">OVERVIEW</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Building2}>{spec.overviewTitle}</HeadingIcon></h2>
            <p className="bx-lead bx-anim-text">{spec.overviewBody}</p>
          </div>
        </section>

        {/* 3. KEY HIGHLIGHTS */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">KEY HIGHLIGHTS</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Layers}>Corridor &amp; site strengths</HeadingIcon></h2>
          </div>
          <div className="bx-grid-3 bx-anim-card-group" style={{ marginTop: '2rem' }}>
            {spec.highlights.map(([title, desc], idx) => (
              <article className="bx-card bx-anim-card" key={title}>
                <div className="bx-card-meta"><span>0{idx + 1}</span></div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4 & 5. VERIFIED SITES STACKED DECK CAROUSEL + 3D EXPERIENCE */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group" style={{ marginBottom: '2rem' }}>
            <span className="bx-eyebrow bx-anim-text">MATCHING BHUMEX SITES</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={MapPin}>Relevant Tamil Nadu parcels</HeadingIcon></h2>
          </div>
          <ParcelDeckCarousel
            items={sites}
            returnTo={`/properties/category/${spec.slug}`}
          />
        </section>

        {/* 6. CLOSING */}
        <ClosingCta eyebrow="PROPERTIES DESK" headline={spec.closingHeadline} />
      </div>

      <style>{styles}</style>
    </div>
  );
}

const styles = `
.bx-pcat-hero {
  position: relative;
  min-height: clamp(420px, 58vh, 540px);
  display: flex;
  align-items: flex-end;
  padding: clamp(6.5rem, 11vw, 8.5rem) clamp(1.25rem, 5vw, 4rem) clamp(3rem, 5vw, 4.25rem);
  overflow: hidden;
  background: #0c2230;
}

.bx-pcat--split-ivory .bx-pcat-hero {
  background: #f6f8fc;
}

.bx-pcat--split-ivory .bx-pcat-hero__img {
  opacity: 0.16;
}

.bx-pcat--split-ivory .bx-pcat-hero__scrim {
  background: linear-gradient(180deg, rgba(246, 248, 252, 0.72), rgba(246, 248, 252, 0.94));
}

.bx-pcat--split-ivory .bx-pcat-hero__eyebrow {
  color: #6937d9;
}

.bx-pcat--split-ivory .bx-pcat-hero__title {
  color: #0c2230;
}

.bx-pcat--split-ivory .bx-pcat-hero__sub {
  color: #475569;
}

.bx-pcat--band-dark .bx-pcat-hero {
  background: #101622;
}

.bx-pcat--editorial-clean .bx-pcat-hero {
  align-items: center;
  text-align: center;
}

.bx-pcat--editorial-clean .bx-pcat-hero__title,
.bx-pcat--editorial-clean .bx-pcat-hero__sub {
  margin-inline: auto;
}

.bx-pcat-hero__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bx-pcat-hero__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(12, 34, 48, 0.5) 0%, rgba(12, 34, 48, 0.88) 100%);
}

.bx-pcat-hero__inner {
  position: relative;
  z-index: 2;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
}

.bx-pcat-hero__eyebrow {
  display: inline-block;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #b5dc3f;
  margin-bottom: 0.85rem;
}

.bx-pcat-hero__title {
  margin: 0 0 1rem;
  font-family: 'Times New Roman', Times, Georgia, serif;
  font-weight: 400;
  font-size: clamp(2.2rem, 4.4vw, 3.8rem);
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #ffffff;
  max-width: 20ch;
}

.bx-pcat-hero__sub {
  margin: 0;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: clamp(1rem, 1.25vw, 1.125rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.86);
  max-width: 44rem;
}
`;
