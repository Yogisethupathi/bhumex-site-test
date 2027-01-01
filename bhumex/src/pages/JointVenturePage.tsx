import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Handshake } from 'lucide-react';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../routes/paths';
import '../components/common/EditorialStyles.css';

const WHY_PARTNER = [
  [
    '01',
    'Unlock Your Land’s Potential',
    'Explore development opportunities that align with your land’s location, accessibility and market potential.',
  ],
  [
    '02',
    'Strategic Development',
    'From initial feasibility assessment to development planning, we focus on creating opportunities for long-term growth.',
  ],
  [
    '03',
    'Transparent Partnerships',
    'Clearly defined responsibilities, mutually agreed commercial terms and open communication throughout the partnership.',
  ],
  [
    '04',
    'Shared Growth',
    'Create value together through a structured joint venture tailored to your land and development objectives.',
  ],
];

const DEVELOPMENT_OPPORTUNITIES = [
  'Industrial Parks',
  'Industrial Land Development',
  'Commercial Developments',
  'Educational Campuses',
  'Integrated Industrial and Commercial Campuses',
];

const FOCUS_LOCATIONS = ['Mannur', 'Valasaivettikadu', 'Varanavasi', 'Kunnavakkam'];

const HOW_IT_WORKS = [
  ['01', 'Share Your Land Details', 'Tell us about your property, location, land extent and expectations.'],
  ['02', 'Land Assessment', 'We evaluate the location, connectivity, documentation and development possibilities.'],
  ['03', 'Partnership Proposal', 'We discuss the development concept, commercial structure and mutual responsibilities.'],
  ['04', 'Agreement & Planning', 'Both parties finalise the partnership terms and development roadmap.'],
  ['05', 'Development & Delivery', 'The project progresses according to the agreed development plan.'],
];

export default function JointVenturePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useBhumexAnimations(pageRef);
  usePageMeta({
    title: 'Joint Venture Partnerships | BhumeX',
    description:
      'Transform your land into an industrial, commercial, or institutional development through a structured joint venture partnership with BhumeX.',
  });

  return (
    <div className="bx-page" ref={pageRef}>
      {/* HERO */}
      <section className="bx-section bx-section--border" style={{ paddingTop: 'clamp(7rem, 11vw, 9.5rem)' }}>
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow bx-anim-text">JOINT VENTURE</span>
          <h1 className="bx-h1 bx-anim-text" style={{ maxWidth: '18ch' }}>
            Your Land. Our Expertise. <em>Shared Growth.</em>
          </h1>
          <p className="bx-lead bx-anim-text" style={{ maxWidth: '46rem', marginBottom: '1rem' }}>
            Transform your land into a purpose-driven development through a strategic partnership with BhumeX.
          </p>
          <p className="bx-lead bx-anim-text" style={{ maxWidth: '46rem' }}>
            We work with landowners to explore industrial, commercial and institutional development opportunities,
            bringing together land potential, strategic planning and development expertise.
          </p>
          <div style={{ marginTop: '1.75rem' }}>
            <Link to={paths.contact} className="bx-jv-btn">
              <span>Discuss a Joint Venture</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY PARTNER WITH BHUMEX */}
      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow bx-anim-text">PARTNERSHIP VALUE</span>
          <h2 className="bx-h2 bx-anim-text">
            <span className="inline-flex items-center gap-2.5">
              <Handshake size={18} strokeWidth={1.5} className="shrink-0 text-[#5328c8]" aria-hidden="true" />
              <span>Why Partner with BhumeX?</span>
            </span>
          </h2>
        </div>
        <div className="bx-grid-2 bx-anim-card-group" style={{ marginTop: '2rem' }}>
          {WHY_PARTNER.map(([num, title, desc]) => (
            <article className="bx-card bx-anim-card" key={num}>
              <div className="bx-card-meta"><span>{num}</span></div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* DEVELOPMENT OPPORTUNITIES & FOCUS LOCATIONS */}
      <section className="bx-section bx-section--border">
        <div className="bx-split" style={{ alignItems: 'start' }}>
          <div>
            <span className="bx-eyebrow">SECTORS &amp; FORMATS</span>
            <h2 className="bx-h2" style={{ marginBottom: '1.25rem' }}>Development Opportunities</h2>
            <ul className="jll-bullets" style={{ marginBottom: 0 }}>
              {DEVELOPMENT_OPPORTUNITIES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="bx-eyebrow">TAMIL NADU CORRIDORS</span>
            <h2 className="bx-h2" style={{ marginBottom: '1.25rem' }}>Our Focus Locations</h2>
            <ul className="jll-bullets" style={{ marginBottom: 0 }}>
              {FOCUS_LOCATIONS.map((loc) => (
                <li key={loc}>{loc}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow">PARTNERSHIP PROCESS</span>
          <h2 className="bx-h2">How It Works</h2>
        </div>
        <div className="bx-num-list" style={{ marginTop: '2rem' }}>
          {HOW_IT_WORKS.map(([num, title, desc]) => (
            <article className="bx-num-row" key={num}>
              <div className="bx-num">{num}</div>
              <div>
                <h3 className="bx-h2" style={{ fontSize: 'clamp(1.35rem, 2.1vw, 1.75rem)', marginBottom: '0.45rem' }}>
                  {title}
                </h3>
                <p className="bx-lead" style={{ margin: 0 }}>{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bx-section" style={{ paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem 2.5rem',
          }}
        >
          <div style={{ maxWidth: '42rem' }}>
            <span className="bx-eyebrow">START A CONVERSATION</span>
            <h2 className="bx-h2">Let’s Build Something Bigger Together.</h2>
            <p className="bx-lead" style={{ marginTop: '0.75rem', marginBottom: 0 }}>
              Your land could be the foundation of the next industrial, commercial or institutional destination.
              Partner with BhumeX to explore what’s possible.
            </p>
          </div>
          <Link to={paths.contact} className="bx-jv-btn">
            <span>Contact Us</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <style>{styles}</style>
    </div>
  );
}

const styles = `
.bx-jv-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 0;
  border-radius: 999px;
  padding: 13px 26px;
  background: #0c2230;
  color: #ffffff;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.22s ease, transform 0.22s ease;
}

.bx-jv-btn:hover {
  background: #6937d9;
  transform: translateY(-1px);
}
`;
