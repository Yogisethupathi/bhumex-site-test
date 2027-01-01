import { useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { BookOpen, Building2, CheckCircle2, Compass, MapPinned } from 'lucide-react';
import content from '../data/bhumexContent.json';
import { HeadingIcon } from '../components/common/HeadingIcon';
import { paths } from '../routes/paths';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialCta, ImageLightbox } from '../components/common/PagePrimitives';
import Experience3DButton from '../components/common/Experience3DButton';
import ClosingCta from '../components/common/ClosingCta';

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const property = content.properties.items.find((p) => p.slug === slug);
  useBhumexAnimations(pageRef, [slug]);
  usePageMeta({
    title: property ? `${property.name} — Industrial Land | BhumeX` : 'Property Details | BhumeX',
    description:
      property?.shortDescription ||
      'Explore strategic industrial land parcels, road connectivity, and masterplan details with BhumeX.',
  });

  if (!property) {
    return <Navigate to="/properties" replace />;
  }

  const relatedProperties = content.properties.items.filter((p) => p.slug !== property.slug).slice(0, 2);
  const relatedInsights = content.insights.articles.filter((a) =>
    property.relatedInsights.includes(a.slug)
  );

  return (
    <div className="bx-page" ref={pageRef}>
      {/* OVERVIEW */}
      <section className="bx-section">
        <div className="bx-anim-text-group">
          <div style={{ marginBottom: '1.5rem' }}>
            <EditorialCta label="Back to all properties" to="/properties" />
          </div>
          <span className="bx-eyebrow bx-anim-text">
            {property.acres} · {property.category}
          </span>
          <h1 className="bx-h1 bx-anim-text">{property.name}</h1>
          <p className="bx-lead bx-anim-text">{property.overview}</p>
        </div>

        <div className="bx-stats">
          <div className="bx-stat">
            <span className="bx-stat-num">{property.acres}</span>
            <span className="bx-stat-label">Indicative Extent</span>
          </div>
          <div className="bx-stat">
            <span className="bx-stat-num" style={{ fontSize: 'clamp(1.25rem, 2vw, 1.65rem)', color: '#102336' }}>
              {property.location}
            </span>
            <span className="bx-stat-label">Corridor Location</span>
          </div>
          <div className="bx-stat">
            <span className="bx-stat-num" style={{ fontSize: 'clamp(1.25rem, 2vw, 1.65rem)', color: '#102336' }}>
              {property.category}
            </span>
            <span className="bx-stat-label">Primary Application</span>
          </div>
        </div>
      </section>

      {/* FULL PROPERTY LAYOUT WITH LIGHTBOX */}
      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group" style={{ marginBottom: '1.5rem' }}>
          <span className="bx-eyebrow bx-anim-text">SITE LAYOUT</span>
          <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={MapPinned}>Concept layout &amp; context</HeadingIcon></h2>
        </div>

        <figure className="bx-media bx-media--contain bx-anim-image">
          <button
            type="button"
            className="bx-media-trigger"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Enlarge ${property.name} layout`}
          >
            <img
              src={property.asset}
              alt={property.assetAlt}
              style={{ maxHeight: '70vh', width: '100%', objectFit: 'contain' }}
            />
          </button>
        </figure>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem', marginTop: '1.75rem', marginBottom: '0.75rem' }}>
          <p className="bx-caption" style={{ margin: 0 }}>{property.assetCaption}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem' }}>
            <Experience3DButton
              label="Experience in 3D"
              onClick={() =>
                navigate(paths.land3d, {
                  state: { siteSlug: property.slug, returnTo: `/properties/${property.slug}` },
                })
              }
            />
            <Experience3DButton
              label="Enlarge layout"
              plain
              onClick={() => setLightboxOpen(true)}
            />
          </div>
        </div>
      </section>

      {/* LOCATION, POTENTIAL & HIGHLIGHTS */}
      <section className="bx-section bx-section--border">
        <div className="bx-split" style={{ alignItems: 'start' }}>
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">LOCATION &amp; POTENTIAL</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Compass}>Development context</HeadingIcon></h2>
            <p className="bx-lead bx-anim-text" style={{ marginBottom: '1.25rem' }}>{property.locationInfo}</p>
            <p className="bx-lead bx-anim-text">{property.developmentPotential}</p>
          </div>

          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">KEY HIGHLIGHTS</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={CheckCircle2}>Site overview points</HeadingIcon></h2>
            <ul className="bx-bullets bx-anim-text">
              {property.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <span className="bx-eyebrow bx-anim-text" style={{ marginTop: '1.25rem' }}>SITE VISIT QUESTIONS</span>
            <ul className="bx-bullets bx-anim-text">
              {property.siteVisitQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="bx-caption" style={{ marginTop: '2rem' }}>{content.shared.publicationNote}</p>
      </section>

      {/* RELATED PROPERTIES */}
      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group" style={{ marginBottom: '2rem' }}>
          <span className="bx-eyebrow bx-anim-text">MORE SITES</span>
          <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Building2}>Related properties</HeadingIcon></h2>
        </div>
        <div className="bx-grid-2 bx-anim-card-group">
          {relatedProperties.map((rel) => (
            <article className="bx-card bx-anim-card" key={rel.slug}>
              <div className="bx-card-meta">
                <span>{rel.acres}</span>
                <span>{rel.category}</span>
              </div>
              <h3>{rel.name}</h3>
              <p>{rel.shortDescription}</p>
              <div>
                <EditorialCta label={`Explore ${rel.name}`} to={`/properties/${rel.slug}`} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* RELATED INSIGHTS */}
      {relatedInsights.length > 0 && (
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
      )}

      {/* CLOSING CTA */}
      <ClosingCta
        eyebrow="SITE BRIEFING"
        headline={`Interested in ${property.name}? Connect with our land desk.`}
      />

      {lightboxOpen && (
        <ImageLightbox
          src={property.asset}
          alt={property.assetAlt}
          caption={property.assetCaption}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
