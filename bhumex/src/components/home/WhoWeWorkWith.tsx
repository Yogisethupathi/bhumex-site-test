import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '../../routes/paths';

const NEED_LAND_POINTS = [
  'Target acreage and parcel configuration',
  'Preferred Tamil Nadu industrial corridor or town',
  'Intended manufacturing, logistics, or park use',
  'Target acquisition and handover timeline',
];

const OWN_LAND_POINTS = [
  'Clear audit of title, EC, patta, and survey records',
  'Direct institutional buyer or JV partner matching',
  'Outright sale or area/revenue-share structuring',
  'Contiguous aggregation and infrastructure readiness',
];

export default function WhoWeWorkWith() {
  const [tab, setTab] = useState<'need' | 'own'>('need');

  return (
    <section className="bx-www" aria-labelledby="www-heading">
      <div className="bx-www__inner">
        <div className="bx-www__head">
          <span className="bx-www__eyebrow">LAND ACQUISITION · BOTH SIDES</span>
          <h2 id="www-heading" className="bx-www__title">
            Acquiring land or unlocking it, we work <em>both sides.</em>
          </h2>
          <div className="bx-www__tabs" role="tablist" aria-label="Choose your land requirement">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'need'}
              className={`bx-www__tab${tab === 'need' ? ' is-active' : ''}`}
              onClick={() => setTab('need')}
            >
              I need land
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'own'}
              className={`bx-www__tab${tab === 'own' ? ' is-active' : ''}`}
              onClick={() => setTab('own')}
            >
              I own land
            </button>
          </div>
        </div>

        {tab === 'need' ? (
          <div className="bx-www__card" role="tabpanel">
            <div className="bx-www__copy">
              <h3>Expanding? Start on the right ground.</h3>
              <p>
                For manufacturers, warehousing and logistics operators, and developers who need land that is ready for
                approvals and construction — not a legal puzzle.
              </p>
              <Link to={paths.contact} className="bx-www__cta">
                <span>Share your requirement</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="bx-www__lists">
              <div className="bx-www__list-block">
                <span className="bx-www__kicker">YOU TELL US</span>
                <ul className="jll-bullets" style={{ marginBottom: '1.25rem' }}>
                  {NEED_LAND_POINTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="bx-www__reply">
                <span className="bx-www__kicker">WE COME BACK WITH</span>
                <p>A shortlist of parcels, their documents, and site-visit slots.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bx-www__card" role="tabpanel">
            <div className="bx-www__copy">
              <h3>Own land? Make it work harder.</h3>
              <p>
                Landowners in Chengalpattu and around Chennai can sell outright or partner with a developer through a
                joint venture — with BhumeX handling the paperwork and the partner search.
              </p>
              <Link to={paths.contact} className="bx-www__cta">
                <span>List your land</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="bx-www__lists">
              <div className="bx-www__list-block">
                <span className="bx-www__kicker">WHAT YOU GET</span>
                <ul className="jll-bullets" style={{ marginBottom: 0 }}>
                  {OWN_LAND_POINTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
      <style>{styles}</style>
    </section>
  );
}

const styles = `
.bx-www {
  background: #f6f8fc;
  padding: clamp(56px, 6.5vw, 96px) clamp(20px, 5vw, 64px);
  border-top: 1px solid #e6e8ec;
  border-bottom: 1px solid #e6e8ec;
}

.bx-www__inner {
  max-width: 1180px;
  margin: 0 auto;
}

.bx-www__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: clamp(28px, 3.5vw, 42px);
}

.bx-www__eyebrow {
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #6937d9;
}

.bx-www__title {
  margin: 0;
  font-family: 'Times New Roman', Times, Georgia, serif;
  font-weight: 400;
  font-size: clamp(2rem, 3.6vw, 3rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #0c2230;
}

.bx-www__title em {
  color: #6937d9;
  font-style: italic;
}

.bx-www__tabs {
  display: inline-flex;
  gap: 8px;
  padding: 5px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #dcdfe2;
}

.bx-www__tab {
  border: 0;
  border-radius: 999px;
  padding: 10px 20px;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.88rem;
  font-weight: 600;
  color: #475569;
  background: transparent;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.bx-www__tab.is-active {
  background: #0c2230;
  color: #ffffff;
}

.bx-www__card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: clamp(28px, 4.5vw, 64px);
  background: #ffffff;
  border: 1px solid #e0e1e2;
  border-radius: 14px;
  padding: clamp(26px, 3.5vw, 48px);
  box-shadow: 0 15px 34px -20px rgba(12, 34, 48, 0.16);
  align-items: start;
}

.bx-www__copy h3 {
  margin: 0 0 14px;
  font-family: 'Times New Roman', Times, Georgia, serif;
  font-weight: 400;
  font-size: clamp(1.6rem, 2.5vw, 2.15rem);
  line-height: 1.15;
  color: #0c2230;
}

.bx-www__copy p {
  margin: 0 0 24px;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.98rem;
  line-height: 1.65;
  color: #475569;
  max-width: 34rem;
}

.bx-www__cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  border-radius: 999px;
  background: #0c2230;
  color: #ffffff;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.22s ease, transform 0.22s ease;
}

.bx-www__cta:hover {
  background: #6937d9;
  transform: translateY(-1px);
}

.bx-www__kicker {
  display: block;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #6937d9;
  margin-bottom: 8px;
}

.bx-www__reply {
  padding: 16px 18px;
  border-radius: 10px;
  background: #f6f8fc;
  border: 1px solid #e6e8ec;
}

.bx-www__reply p {
  margin: 0;
  font-family: var(--bx-sans, 'Manrope', sans-serif);
  font-size: 0.95rem;
  line-height: 1.55;
  color: #0c2230;
  font-weight: 500;
}

@media (max-width: 860px) {
  .bx-www__card {
    grid-template-columns: 1fr;
  }
}
`;
