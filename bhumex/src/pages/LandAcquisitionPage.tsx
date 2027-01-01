import { Link } from 'react-router-dom';
import { Landmark } from 'lucide-react';
import WhoWeWorkWith from '../components/home/WhoWeWorkWith';
import ClosingCta from '../components/common/ClosingCta';
import { HeadingIcon } from '../components/common/HeadingIcon';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../routes/paths';
import '../components/common/EditorialStyles.css';

const ACQUISITION_PILLARS = [
  ['01', 'Corridor Sourcing', 'Targeted parcel identification across Sriperumbudur, Oragadam, Mannur, Kunnavakkam, and Chengalpattu.'],
  ['02', 'Title & EC Verification', 'Complete chain-of-title audit, encumbrance checks, and revenue record reconciliation before capital moves.'],
  ['03', 'Contiguous Aggregation', 'Consolidating fragmented holdings into single-title industrial footprints with verified road frontage.'],
  ['04', 'Deal & JV Structuring', 'Outright purchase, phased acquisition, or area/revenue-share joint ventures tailored to your timeline.'],
];

export default function LandAcquisitionPage() {
  usePageMeta({
    title: 'Land Acquisition — Industrial & JV Land Solutions | BhumeX',
    description:
      'Acquire title-verified, contiguous industrial land across Tamil Nadu or structure a joint venture for your land parcel with BhumeX.',
  });

  return (
    <div className="bx-page">
      <section className="bx-section bx-section--border" style={{ paddingTop: 'clamp(7rem, 11vw, 9.5rem)' }}>
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow">LAND ACQUISITION</span>
          <h1 className="bx-h1" style={{ maxWidth: '18ch' }}>
            Acquiring industrial land, <em>without the friction.</em>
          </h1>
          <p className="bx-lead" style={{ maxWidth: '46rem' }}>
            Whether you are acquiring contiguous acreage for a manufacturing plant or unlocking value from land you
            already own, BhumeX handles parcel sourcing, title verification, aggregation, and closure under one roof.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.75rem' }}>
            <Link to={paths.contact} className="bx-www__cta">
              <span>Discuss land acquisition</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link to={paths.properties} className="bx-cta">
              <span>View available properties</span>
              <span className="bx-cta__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <WhoWeWorkWith />

      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow">ACQUISITION FRAMEWORK</span>
          <h2 className="bx-h2"><HeadingIcon icon={Landmark}>What our land acquisition desk handles</HeadingIcon></h2>
        </div>
        <div className="bx-num-list" style={{ marginTop: '2rem' }}>
          {ACQUISITION_PILLARS.map(([num, title, desc]) => (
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

      <ClosingCta
        eyebrow="ACQUISITION DESK"
        headline="Ready to acquire or structure your industrial land parcel?"
      />
    </div>
  );
}
