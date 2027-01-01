import { useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { CheckSquare, ClipboardList, Workflow } from 'lucide-react';
import content from '../data/bhumexContent.json';
import { HeadingIcon } from '../components/common/HeadingIcon';
import { services as legacyServices } from '../data/services';
import { paths } from '../routes/paths';
import OfferingDetailPage from './OfferingDetailPage';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialCta } from '../components/common/PagePrimitives';
import ClosingCta from '../components/common/ClosingCta';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef<HTMLDivElement>(null);
  const service = content.services.items.find((s) => s.slug === slug);

  useBhumexAnimations(pageRef, [slug]);
  usePageMeta({
    title: service ? `${service.title} | BhumeX Services` : 'Service Details | BhumeX',
    description:
      service?.summary ||
      'End-to-end industrial land advisory, approvals, and infrastructure development by BhumeX.',
  });

  if (!service) {
    const isLegacy = legacyServices.some((s) => s.slug === slug);
    if (isLegacy) {
      return <OfferingDetailPage items={legacyServices} back={paths.services} />;
    }
    return <Navigate to="/services" replace />;
  }

  const otherServices = content.services.items.filter((s) => s.slug !== service.slug);

  return (
    <div className="bx-page" ref={pageRef}>
      <section className="bx-section">
        <div className="bx-anim-text-group">
          <div style={{ marginBottom: '1.5rem' }}>
            <EditorialCta label="Back to all services" to="/services" />
          </div>
          <span className="bx-eyebrow bx-anim-text">SERVICE {service.number}</span>
          <h1 className="bx-h1 bx-anim-text">{service.title}</h1>
          <p className="bx-lead bx-anim-text">{service.summary}</p>
        </div>
      </section>

      <section className="bx-section bx-section--border">
        <div className={service.asset ? 'bx-split' : 'bx-grid-2'} style={{ alignItems: 'start' }}>
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">SCOPE OF WORK</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={ClipboardList}>What this stage covers</HeadingIcon></h2>
            <ul className="bx-bullets bx-anim-text">
              {service.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <span className="bx-eyebrow bx-anim-text" style={{ marginTop: '1.5rem' }}>
              PREPARATION CHECKLIST
            </span>
            <h2 className="bx-h2 bx-anim-text" style={{ fontSize: 'clamp(1.35rem, 2.1vw, 1.75rem)' }}>
              <HeadingIcon icon={CheckSquare}>What to prepare before starting</HeadingIcon>
            </h2>
            <ul className="bx-bullets bx-anim-text">
              {service.preparation.map((prep) => (
                <li key={prep}>{prep}</li>
              ))}
            </ul>
          </div>

          {service.asset && (
            <div>
              <figure className="bx-media bx-media--contain bx-anim-image">
                <img src={service.asset} alt={service.assetAlt} loading="lazy" />
              </figure>
              {service.assetCaption && <p className="bx-caption">{service.assetCaption}</p>}
            </div>
          )}
        </div>
      </section>

      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group" style={{ marginBottom: '2rem' }}>
          <span className="bx-eyebrow bx-anim-text">COMPLETE WORKFLOW</span>
          <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Workflow}>Other service stages</HeadingIcon></h2>
        </div>
        <div className="bx-grid-2 bx-anim-card-group">
          {otherServices.map((other) => (
            <article className="bx-card bx-anim-card" key={other.slug}>
              <div className="bx-card-meta">
                <span>STAGE {other.number}</span>
              </div>
              <h3>{other.title}</h3>
              <p>{other.summary}</p>
              <div>
                <EditorialCta label={other.cta} to={`/services/${other.slug}`} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCta
        eyebrow="SPEAK WITH OUR TEAM"
        headline={`Plan ${service.title.toLowerCase()} for your next site.`}
      />
    </div>
  );
}
