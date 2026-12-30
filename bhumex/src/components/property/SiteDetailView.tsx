import { useNavigate, useParams } from 'react-router-dom';
import { siteDetails } from '../../data/siteDetails';
import { paths } from '../../routes/paths';
import { usePageMeta } from '../../hooks/usePageMeta';
import './SiteDetailView.css';

const DEFAULT_HIGHLIGHT_IMAGES = [
  '/photo_2026-12-24_14-45-35 (2).jpg',
  '/photo_2026-12-24_14-45-35.jpg',
  '/melnallathur.jpg',
  '/photo_2026-12-24_14-45-36 (2).jpg',
];

function PossibilityIcon({ index }: { index: number }) {
  const common = {
    width: 38,
    height: 38,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (index) {
    case 0:
      return (
        <svg {...common}>
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
          <path d="M22 10v6" />
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <path d="M3 21V9l9-5 9 5v12" />
          <path d="M9 21v-6h6v6" />
          <path d="M3 21h18" />
          <path d="M9 11h6" />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <path d="M1 7h13v9H1z" />
          <path d="M14 10h4l3 3v3h-7z" />
          <circle cx="5.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="17.5" r="2" />
        </svg>
      );
    case 3:
      return (
        <svg {...common}>
          <path d="M3 21V8l3-3v6l5-3v4l5-3v4l5-2v10H3Z" />
          <path d="M7 16h2M12 16h2M17 16h2" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" />
          <path d="M14 9h4a2 2 0 0 1 2 2v10" />
          <path d="M2 21h20" />
          <path d="M8 7h2M8 11h2M8 15h2M16 13h2M16 17h2" />
        </svg>
      );
  }
}

export default function SiteDetailView() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const data = slug ? siteDetails[slug.toLowerCase()] : undefined;

  usePageMeta({
    title: data ? `${data.title} — Site Overview | BhumeX` : 'Site Details | BhumeX',
    description:
      data?.subtitle ||
      'Detailed site profile, connectivity, and industrial development possibilities with BhumeX.',
  });

  if (!data) {
    return (
      <section className="sdv-empty">
        <h2>Site details not found</h2>
        <p>Please select a valid property to view its details.</p>
      </section>
    );
  }

  const base = import.meta.env.BASE_URL;
  const resolveAsset = (path: string) => `${base}${path.replace(/^\//, '')}`;
  const highlightImgs = data.highlightImages ?? DEFAULT_HIGHLIGHT_IMAGES;
  const advantageImg = data.advantageImage ?? highlightImgs[0];

  return (
    <div className="sdv-page">
      <div className="sdv-inner">
        <header className="sdv-header">
          <div className="sdv-top-ornament" aria-hidden="true">
            <span className="sdv-top-pill" />
          </div>
          <h1 className="sdv-title">{data.title}</h1>
          <p className="sdv-subtitle">{data.subtitle}</p>
        </header>

        <section className="sdv-split">
          <div className="sdv-table-card">
            <div className="sdv-table-head">PROPERTY SNAPSHOT</div>
            <table className="sdv-table">
              <tbody>
                {data.snapshot.map(([label, value]) => (
                  <tr key={label}>
                    <th>{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="sdv-vdivider" aria-hidden="true" />

          <div className="sdv-advantage">
            <img
              className="sdv-advantage-bg"
              src={resolveAsset(advantageImg)}
              alt=""
              aria-hidden="true"
            />
            <span className="sdv-pin-wrap" aria-hidden="true">
              <svg
                width="44"
                height="44"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.62 6.84 12.1 7.13 12.37a.55.55 0 0 0 .74 0c.29-.27 7.13-6.75 7.13-12.37C19.5 5.36 16.14 2 12 2Zm0 10.6a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Z" />
              </svg>
            </span>
            <h3>{data.advantageTitle}</h3>
            <p>{data.advantageDesc}</p>
          </div>
        </section>

        <section>
          <h2 className="sdv-rule-title">KEY INVESTMENT HIGHLIGHTS</h2>
          <div className="sdv-highlights">
            {data.highlights.map(([num, title, desc], i) => (
              <article key={num} className="sdv-hcard">
                <span className="sdv-hnum">{num}</span>
                <span className="sdv-hsep" aria-hidden="true" />
                <div className="sdv-hbody">
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
                <img
                  className="sdv-hthumb"
                  src={resolveAsset(highlightImgs[i % highlightImgs.length])}
                  alt={title}
                />
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="sdv-rule-title">SUITABLE DEVELOPMENT POSSIBILITIES</h2>
          <div className="sdv-possibilities">
            {data.possibilities.map(([title, desc], i) => (
              <article key={title} className="sdv-pcard">
                <span className="sdv-picon">
                  <PossibilityIcon index={i} />
                </span>
                <h4>{title}</h4>
                <p>{desc}</p>
              </article>
            ))}
          </div>

          <h2 className="sdv-rule-title">VALUE PROPOSITION</h2>
          <div className="sdv-vp-box">{data.valueProposition}</div>

          <div className="sdv-cta-row">
            <button
              type="button"
              className="sdv-cta-btn"
              onClick={() => navigate(`${paths.contact}?${new URLSearchParams({ site: slug ?? '' })}`)}
            >
              Contact
            </button>
          </div>
        </section>
      </div>

      <svg
        className="sdv-wave"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,78 C260,165 560,15 880,108 C1130,180 1320,108 1440,56 L1440,180 L0,180 Z"
          fill="#eee5d3"
          opacity="0.7"
        />
        <path
          d="M0,122 C310,48 640,175 990,94 C1210,44 1340,115 1440,86 L1440,180 L0,180 Z"
          fill="#e7dac1"
          opacity="0.58"
        />
      </svg>
    </div>
  );
}
