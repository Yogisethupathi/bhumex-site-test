import { Link, Navigate, useParams } from 'react-router-dom';
import { BarChart3, Layers, MapPin, Navigation, Package } from 'lucide-react';
import { HeadingIcon } from '../components/common/HeadingIcon';
import type { Offering } from '../types/offering';
import { getOfferingExtra } from '../data/offeringPackages';
import { image } from '../utils/image';
import { paths } from '../routes/paths';
import { usePageMeta } from '../hooks/usePageMeta';
import './OfferingDetailPage.css';

export default function OfferingDetailPage({ items, back }: { items: Offering[]; back: string }) {
  const { slug } = useParams();
  const item = items.find(i => i.slug === slug);
  usePageMeta({
    title: item ? `${item.title} | BhumeX` : 'Land Package | BhumeX',
    description:
      item?.text ||
      'Explore industrial land packages and sector-ready infrastructure solutions with BhumeX.',
  });
  if (!item) return <Navigate to={back} replace />;

  const extra = getOfferingExtra(item.slug);

  return (
    <div className="odp-page">
      <div className="odp-inner">
        <Link className="odp-back" to={back}>
          ← Back
        </Link>
        <div>
          <span className="odp-eyebrow">Land Package &amp; Usage Overview</span>
          <h1 className="odp-title">{item.title}</h1>
          <p className="odp-lead">{item.text}</p>
        </div>

        <div className="odp-hero-media">
          <img src={image(item.image)} alt={item.title} />
        </div>

        <div className="odp-stats">
          {extra.stats.map(([val, label]) => (
            <div key={label} className="odp-stat">
              <strong>{val}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="odp-sec-head">
          <h2><HeadingIcon icon={Package}>Indicative Land Packages</HeadingIcon></h2>
          <span>Illustrative Sample Tiers</span>
        </div>
        <div className="odp-packages">
          {extra.packages.map(pkg => (
            <article key={pkg.name} className="odp-pkg">
              <span className="odp-pkg-tier">{pkg.tier}</span>
              <h3>{pkg.name}</h3>
              <div className="odp-pkg-acres">{pkg.acres}</div>
              <div className="odp-pkg-price">{pkg.priceBand}</div>
              <p className="odp-pkg-desc">{pkg.summary}</p>
              <ul className="odp-pkg-specs">
                <li className="flex items-center gap-2">
                  <Navigation size={13} strokeWidth={1.75} className="shrink-0 text-[#5328c8]" aria-hidden="true" />
                  <span><strong>Access:</strong> {pkg.frontage}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Navigation size={13} strokeWidth={1.75} className="shrink-0 text-[#5328c8]" aria-hidden="true" />
                  <span><strong>Utilities:</strong> {pkg.utilities}</span>
                </li>
              </ul>
              <div className="odp-tags">
                {pkg.idealFor.map(tag => (
                  <span key={tag} className="odp-tag">{tag}</span>
                ))}
              </div>
              <Link
                className="odp-pkg-btn"
                to={paths.properties}
              >
                Explore properties →
              </Link>
            </article>
          ))}
        </div>

        <div className="odp-sec-head">
          <h2><HeadingIcon icon={BarChart3}>Typical Land Usage Breakdown</HeadingIcon></h2>
          <span>Master-Planning Benchmark</span>
        </div>
        <div className="odp-usage-grid">
          <div className="odp-usage-card">
            {extra.usage.map(row => (
              <div key={row.label} className="odp-bar-row">
                <div className="odp-bar-top">
                  <strong>{row.label}</strong>
                  <span>{row.share}%</span>
                </div>
                <div className="odp-bar-track">
                  <div className="odp-bar-fill" style={{ width: `${row.share}%` }} />
                </div>
                <p className="odp-bar-note">{row.note}</p>
              </div>
            ))}
          </div>

          <div className="odp-suit-card">
            {extra.suitability.map(([title, desc]) => (
              <div key={title} className="odp-suit-item">
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="odp-sec-head">
          <h2><HeadingIcon icon={Layers}>Core Applications</HeadingIcon></h2>
          <span>{item.title}</span>
        </div>
        <div className="odp-points">
          {item.points.map((point, i) => (
            <div key={point} className="odp-point">
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h4>{point}</h4>
            </div>
          ))}
        </div>

        <div className="odp-sec-head">
          <h2><HeadingIcon icon={MapPin}>Representative Corridors</HeadingIcon></h2>
          <span>Illustrative Availability</span>
        </div>
        <div className="odp-table-wrap">
          <table className="odp-table">
            <thead>
              <tr>
                <th>Corridor / Belt</th>
                <th>Indicative Scale</th>
                <th>Road &amp; Access</th>
                <th>Primary Usage</th>
              </tr>
            </thead>
            <tbody>
              {extra.corridors.map(row => (
                <tr key={row.corridor}>
                  <td>{row.corridor}</td>
                  <td>{row.available}</td>
                  <td>{row.access}</td>
                  <td>{row.bestUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="odp-cta-box">
          <h3>Plan your {item.title.toLowerCase()} footprint</h3>
          <p>
            Share your acreage requirement, power load, and timeline. Our team will shortlist matching parcels and
            prepare a site-comparison dossier.
          </p>
          <Link className="odp-cta-btn" to={paths.properties}>
            Explore properties →
          </Link>
          <p className="odp-disclaimer">
            Sample package sizes, pricing bands, and usage splits are illustrative placeholder data. Verify current
            availability, zoning, and rates directly with BhumeX.
          </p>
        </div>
      </div>
    </div>
  );
}
