import { useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BookOpen, Compass, Sparkles } from 'lucide-react';
import ClosingCta from '../components/common/ClosingCta';
import { HeadingIcon } from '../components/common/HeadingIcon';
import content from '../data/bhumexContent.json';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../routes/paths';
import '../components/common/EditorialStyles.css';

interface TopicConfig {
  slug: string;
  theme: 'dark-masthead' | 'ivory-editorial' | 'slate-brief' | 'split-dossier';
  eyebrow: string;
  title: string;
  subtitle: string;
  overviewTitle: string;
  overviewBody: string;
  heroImage: string;
  highlights: [string, string][];
  articleSlugs: string[];
  closingHeadline: string;
}

const TOPICS: Record<string, TopicConfig> = {
  'research-reports': {
    slug: 'research-reports',
    theme: 'dark-masthead',
    eyebrow: 'INSIGHTS · RESEARCH REPORTS',
    title: 'Industrial Corridor & Land Research',
    subtitle:
      'Structured field analysis across Mannur, Sriperumbudur, Oragadam, Kunnavakkam, and Tamil Nadu’s industrial belts.',
    overviewTitle: 'Grounded in survey plans, road frontage, and usable acreage',
    overviewBody:
      'Our research translates conceptual site plans, regional connectivity, and statutory workflows into practical guidance for manufacturing and logistics teams.',
    heroImage: '/about-tower.webp',
    highlights: [
      ['Usable vs. Gross Acreage', 'How internal 40 ft and 60 ft road networks and setbacks shape net buildable area.'],
      ['Corridor Positioning', 'Comparing contiguous land parcels along GST Road (NH 45), Sriperumbudur, and Thiruvallur.'],
      ['Multi-Phase Expansion', 'Structuring immediate plant setup alongside reserved contiguous phase-two acreage.'],
    ],
    articleSlugs: ['gross-vs-usable-acreage', 'reading-a-concept-layout-before-a-site-visit', 'mannur-industrial-corridor'],
    closingHeadline: 'Discuss corridor research with our land intelligence team.',
  },
  'thought-leadership': {
    slug: 'thought-leadership',
    theme: 'ivory-editorial',
    eyebrow: 'INSIGHTS · THOUGHT LEADERSHIP',
    title: 'Solving Expansion, Not Just Selling Land',
    subtitle:
      'Perspectives on institutional land aggregation, legal diligence, and single-window infrastructure delivery in India.',
    overviewTitle: 'Why fragmented broking slows industrial growth',
    overviewBody:
      'Transforming fragmented holdings into institutional-grade industrial ground requires upfront title audits, zoning alignment, and coordinated civil execution.',
    heroImage: '/about-1.webp',
    highlights: [
      ['Diligence Before Capital', 'Verifying EC, patta, chitta, and FMB sketches prior to commercial commitments.'],
      ['Contiguous Aggregation', 'Consolidating scattered plots into single-title industrial footprints with clear access.'],
      ['Accountable Delivery', 'Aligning acquisition, approvals, and site infrastructure under one execution team.'],
    ],
    articleSlugs: ['records-to-verify-before-buying-industrial-land', 'preparing-for-site-handover', 'about-the-data-and-assumptions'],
    closingHeadline: 'Explore how BhumeX structures accountable land delivery.',
  },
  'market-updates': {
    slug: 'market-updates',
    theme: 'slate-brief',
    eyebrow: 'INSIGHTS · MARKET UPDATES',
    title: 'Tamil Nadu Manufacturing & Logistics Corridors',
    subtitle:
      'Tracking active industrial zones, highway frontage, and infrastructure readiness across Chennai’s surrounding growth belts.',
    overviewTitle: 'Active industrial clusters across 560+ portfolio acres',
    overviewBody:
      'From automotive and engineering belts near Melnallathur and Valasaivettikadu to phased 200-acre zones in Kunnavakkam, corridor access drives site selection.',
    heroImage: '/about-port.webp',
    highlights: [
      ['Sriperumbudur & Mannur', '137-acre nine-plot connected layout served by 60 ft internal roads.'],
      ['Oragadam & Valasaivettikadu', '105-acre on-road parcel with 40 ft frontage near automotive logistics hubs.'],
      ['Kunnavakkam & Varanavasi', '200-acre two-phase industrial campus proposal along 60 ft road access.'],
    ],
    articleSlugs: ['comparing-five-industrial-sites-in-tamil-nadu', 'why-road-width-matters-in-industrial-estates', 'tn-defence-corridor'],
    closingHeadline: 'Get corridor-level briefings for your next site.',
  },
  'case-studies': {
    slug: 'case-studies',
    theme: 'split-dossier',
    eyebrow: 'INSIGHTS · CASE STUDIES',
    title: 'Site Layouts, Masterplans & Phased Parcels',
    subtitle:
      'Closer looks at how BhumeX structures multi-plot subdivisions, phased developments, and interactive 3D masterplans.',
    overviewTitle: 'Inspecting real parcel geometry and development staging',
    overviewBody:
      'Review how nine-plot subdivisions in Mannur, six-parcel layouts in Melnallathur, and phased zones in Kunnavakkam move from raw land to build-ready estates.',
    heroImage: '/service1.webp',
    highlights: [
      ['Mannur 9-Plot Subdivision', '137 acres organised around 60 ft roads with plots ranging from 10 to 20.6 acres.'],
      ['Melnallathur 6-Parcel Plan', '68-acre layout (64.11 labelled acres + 3.7 acres of roads) opposite Caterpillar.'],
      ['Interactive 3D Previews', 'Inspect tree cover, boundaries, roads, and staged development in WebGL 3D.'],
    ],
    articleSlugs: ['mannur-industrial-corridor', 'reading-a-concept-layout-before-a-site-visit', 'comparing-five-industrial-sites-in-tamil-nadu'],
    closingHeadline: 'Walk through our active site layouts in 3D or on the ground.',
  },
};

export default function InsightTopicPage({ fixedSlug }: { fixedSlug?: string }) {
  const { slug } = useParams();
  const key = fixedSlug ?? slug ?? '';
  const topic = TOPICS[key];
  const pageRef = useRef<HTMLDivElement>(null);

  useBhumexAnimations(pageRef, [key]);
  usePageMeta({
    title: topic ? `${topic.title} | BhumeX Insights` : 'Insights | BhumeX',
    description: topic?.subtitle || 'Industrial land insights and corridor intelligence across Tamil Nadu.',
  });

  if (!topic) {
    return <Navigate to={paths.insights} replace />;
  }

  const relatedArticles = content.insights.articles.filter((a) => topic.articleSlugs.includes(a.slug));

  return (
    <div ref={pageRef} className={`bx-itp bx-itp--${topic.theme}`}>
      {/* 1. HERO (DISTINCT STYLE PER THEME) */}
      <section className="bx-itp-hero">
        <div className="bx-itp-hero__bg">
          <img src={`${import.meta.env.BASE_URL}${topic.heroImage.replace(/^\//, '')}`} alt={topic.title} />
          <div className="bx-itp-hero__scrim" aria-hidden="true" />
        </div>
        <div className="bx-itp-hero__inner bx-anim-text-group">
          <span className="bx-itp-hero__eyebrow bx-anim-text">{topic.eyebrow}</span>
          <h1 className="bx-itp-hero__title bx-anim-text">{topic.title}</h1>
          <p className="bx-itp-hero__sub bx-anim-text">{topic.subtitle}</p>
        </div>
      </section>

      <div className="bx-page">
        {/* 2. OVERVIEW */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group" style={{ maxWidth: '48rem' }}>
            <span className="bx-eyebrow bx-anim-text">OVERVIEW</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Compass}>{topic.overviewTitle}</HeadingIcon></h2>
            <p className="bx-lead bx-anim-text">{topic.overviewBody}</p>
          </div>
        </section>

        {/* 3. KEY HIGHLIGHTS */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">KEY HIGHLIGHTS</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Sparkles}>Core takeaways</HeadingIcon></h2>
          </div>
          <div className="bx-grid-3 bx-anim-card-group" style={{ marginTop: '2rem' }}>
            {topic.highlights.map(([title, body], i) => (
              <article className="bx-card bx-anim-card" key={title}>
                <div className="bx-card-meta"><span>0{i + 1}</span></div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. DETAILED GUIDES (ALTERNATING / CARD GRID FROM VERIFIED INSIGHTS) */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">FEATURED GUIDES</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={BookOpen}>Related BhumeX briefings</HeadingIcon></h2>
          </div>
          <div className="bx-grid-3 bx-anim-card-group" style={{ marginTop: '2rem' }}>
            {relatedArticles.map((art) => (
              <article className="bx-card bx-anim-card" key={art.slug}>
                <div className="bx-card-meta"><span>{art.category}</span></div>
                <h3>{art.title}</h3>
                <p>{art.summary}</p>
                <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
                  <Link to={`/insights/${art.slug}`} className="bx-cta">
                    <span>Read guide</span>
                    <span className="bx-cta__arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. RELATED LINKS */}
        <section className="bx-section bx-section--border">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 1.75rem' }}>
            <Link to={paths.insights} className="bx-cta">
              <span>All Insights</span>
              <span className="bx-cta__arrow" aria-hidden="true">→</span>
            </Link>
            <Link to={paths.properties} className="bx-cta">
              <span>Explore Properties</span>
              <span className="bx-cta__arrow" aria-hidden="true">→</span>
            </Link>
            <Link to={paths.land3d} className="bx-cta">
              <span>Experience in 3D</span>
              <span className="bx-cta__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* 6. CLOSING */}
        <ClosingCta eyebrow="LAND INTELLIGENCE" headline={topic.closingHeadline} />
      </div>

      <style>{styles}</style>
    </div>
  );
}

const styles = `
.bx-itp-hero {
  position: relative;
  min-height: clamp(400px, 56vh, 520px);
  display: flex;
  align-items: flex-end;
  padding: clamp(6.5rem, 11vw, 8.5rem) clamp(1.25rem, 5vw, 4rem) clamp(3rem, 5vw, 4.25rem);
  overflow: hidden;
  background: #0c2230;
}

.bx-itp--ivory-editorial .bx-itp-hero {
  background: #f5f2eb;
  align-items: center;
  text-align: center;
}

.bx-itp--ivory-editorial .bx-itp-hero__bg {
  opacity: 0.14;
}

.bx-itp--ivory-editorial .bx-itp-hero__scrim {
  background: linear-gradient(180deg, rgba(245, 242, 235, 0.72), rgba(245, 242, 235, 0.92));
}

.bx-itp--ivory-editorial .bx-itp-hero__eyebrow {
  color: #6937d9;
}

.bx-itp--ivory-editorial .bx-itp-hero__title {
  color: #0c2230;
  margin-inline: auto;
}

.bx-itp--ivory-editorial .bx-itp-hero__sub {
  color: #475569;
  margin-inline: auto;
}

.bx-itp--slate-brief .bx-itp-hero {
  background: #141c24;
}

.bx-itp--split-dossier .bx-itp-hero {
  background: #122126;
}

.bx-itp-hero__bg {
  position: absolute;
  inset: 0;
}

.bx-itp-hero__bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bx-itp-hero__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(12, 34, 48, 0.52) 0%, rgba(12, 34, 48, 0.88) 100%);
}

.bx-itp-hero__inner {
  position: relative;
  z-index: 2;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
}

.bx-itp-hero__eyebrow {
  display: inline-block;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #b5dc3f;
  margin-bottom: 0.85rem;
}

.bx-itp-hero__title {
  margin: 0 0 1rem;
  font-family: 'Times New Roman', Times, Georgia, serif;
  font-weight: 400;
  font-size: clamp(2.2rem, 4.4vw, 3.8rem);
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #ffffff;
  max-width: 20ch;
}

.bx-itp-hero__sub {
  margin: 0;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: clamp(1rem, 1.25vw, 1.125rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.86);
  max-width: 44rem;
}
`;
