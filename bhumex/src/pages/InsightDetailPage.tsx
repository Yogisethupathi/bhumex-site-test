import { useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import content from '../data/bhumexContent.json';
import { HeadingIcon } from '../components/common/HeadingIcon';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialCta } from '../components/common/PagePrimitives';
import ClosingCta from '../components/common/ClosingCta';

export default function InsightDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef<HTMLDivElement>(null);
  const article = content.insights.articles.find((a) => a.slug === slug);

  useBhumexAnimations(pageRef, [slug]);
  usePageMeta({
    title: article ? `${article.title} | BhumeX Insights` : 'Insight Article | BhumeX',
    description:
      article?.summary ||
      'Industrial real estate and corridor analysis across Tamil Nadu by BhumeX.',
  });

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const isSvg = article.asset.endsWith('.svg');
  const otherArticles = content.insights.articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  return (
    <div className="bx-page" ref={pageRef}>
      <section className="bx-section">
        <div className="bx-anim-text-group">
          <div style={{ marginBottom: '1.5rem' }}>
            <EditorialCta label="Back to all insights" to="/insights" />
          </div>
          <span className="bx-eyebrow bx-anim-text">{article.category}</span>
          <h1 className="bx-h1 bx-anim-text">{article.title}</h1>
          <p className="bx-lead bx-anim-text">{article.summary}</p>
        </div>

        <figure
          className={`bx-media ${isSvg ? 'bx-media--contain' : 'bx-media--photo'} bx-anim-image`}
          style={{ marginTop: '2.5rem' }}
        >
          <img
            src={article.asset}
            alt={article.assetAlt}
            style={{ maxHeight: '62vh', width: '100%', objectFit: 'contain' }}
          />
        </figure>
        <p className="bx-caption">{article.assetCaption}</p>
      </section>

      <section className="bx-section bx-section--border">
        <div style={{ maxWidth: '72ch', display: 'grid', gap: '2.25rem' }}>
          {article.sections.map((sec) => (
            <div className="bx-anim-text-group" key={sec.heading}>
              <h2 className="bx-h2 bx-anim-text" style={{ fontSize: 'clamp(1.45rem, 2.3vw, 1.95rem)' }}>
                {sec.heading}
              </h2>
              <p className="bx-lead bx-anim-text">{sec.body}</p>
            </div>
          ))}

          <div className="bx-anim-text-group" style={{ paddingTop: '1.25rem', borderTop: '1px solid #e4e7ec' }}>
            <span className="bx-eyebrow bx-anim-text">NEXT STEPS</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem 2.25rem', marginTop: '0.5rem' }}>
              {article.relatedLinks.map((lnk) => (
                <EditorialCta key={lnk.to} label={lnk.label} to={lnk.to} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group" style={{ marginBottom: '2rem' }}>
          <span className="bx-eyebrow bx-anim-text">MORE GUIDES</span>
          <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={BookOpen}>Continue reading</HeadingIcon></h2>
        </div>
        <div className="bx-grid-3 bx-anim-card-group">
          {otherArticles.map((other) => (
            <article className="bx-card bx-anim-card" key={other.slug}>
              <div className="bx-card-meta">
                <span>{other.category}</span>
              </div>
              <h3>{other.title}</h3>
              <p>{other.summary}</p>
              <div>
                <EditorialCta label="Read article" to={`/insights/${other.slug}`} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCta
        eyebrow="LAND ADVISORY"
        headline="Have questions about Tamil Nadu industrial corridors?"
      />
    </div>
  );
}
