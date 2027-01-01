import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../routes/paths';
import '../components/common/EditorialStyles.css';

const WHY_ZONING = [
  [
    '01',
    'Land-Use & Conversion Clarity',
    'Verify current agricultural, dry, or industrial classification and map the exact path to compliant industrial or commercial conversion.',
  ],
  [
    '02',
    'Revenue & Survey Alignment',
    'Reconcile patta, chitta, adangal, and FMB sketches with on-ground total-station boundaries before capital is committed.',
  ],
  [
    '03',
    'Statutory & Authority Mapping',
    'Navigate DTCP, CMDA, local panchayat, road-access NOC, and pollution board requirements with clear accountability.',
  ],
  [
    '04',
    'De-Risked Execution',
    'Prevent late-stage approval bottlenecks so factories, warehouses, and industrial parks move smoothly from acquisition to construction.',
  ],
];

const APPROVAL_SCOPE = [
  'Industrial & Commercial Land-Use Verification',
  'Patta, Chitta, Adangal & FMB Sketch Audit',
  'Encumbrance Certificate (EC) & Chain-of-Title Review',
  'DTCP / CMDA Layout & Building Plan Clearances',
  'Approach Road, Setback & Utility NOC Coordination',
];

const FOCUS_CORRIDORS = [
  'Mannur — Sriperumbudur Belt (137 Acres)',
  'Valasaivettikadu — Oragadam Corridor (105 Acres)',
  'Kunnavakkam & Varanavasi — Phased Zone (200 Acres)',
  'Melnallathur — Caterpillar Corridor (68 Acres)',
];

const APPROVAL_STEPS = [
  ['01', 'Share Survey & Parcel Details', 'Provide survey numbers, village, extent, and your proposed industrial or commercial use case.'],
  ['02', 'Record & Zoning Audit', 'We examine title history, EC, patta, FMB sketches, and masterplan zoning classifications.'],
  ['03', 'Clearance Roadmap', 'We outline required statutory approvals, conversion steps, road-width norms, and realistic timelines.'],
  ['04', 'Liaisoning & Filings', 'Coordinate documentation, technical drawings, and authority submissions for compliant approvals.'],
  ['05', 'Approval-Ready Handover', 'Deliver verified records and statutory clearances so construction and operations can proceed cleanly.'],
];

export default function ZoningApprovalsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useBhumexAnimations(pageRef);
  usePageMeta({
    title: 'Zoning & Approvals — Tamil Nadu Industrial Land Compliance | BhumeX',
    description:
      'Industrial land zoning verification, patta and FMB reconciliation, DTCP/CMDA clearances, and statutory approvals across Tamil Nadu with BhumeX.',
  });

  return (
    <div className="bx-page" ref={pageRef}>
      {/* HERO */}
      <section className="bx-section bx-section--border" style={{ paddingTop: 'clamp(7rem, 11vw, 9.5rem)' }}>
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow bx-anim-text">ZONING &amp; APPROVALS</span>
          <h1 className="bx-h1 bx-anim-text" style={{ maxWidth: '18ch' }}>
            Clear Zoning. Verified Records. <em>Build-Ready Land.</em>
          </h1>
          <p className="bx-lead bx-anim-text" style={{ maxWidth: '46rem', marginBottom: '1rem' }}>
            Eliminate regulatory surprises before you invest or break ground across Tamil Nadu’s industrial corridors.
          </p>
          <p className="bx-lead bx-anim-text" style={{ maxWidth: '46rem' }}>
            BhumeX audits title history, revenue records, land-use classification, and statutory clearances so your
            manufacturing plant, warehouse, or industrial park moves forward with certainty.
          </p>
          <div style={{ marginTop: '1.75rem' }}>
            <Link to={paths.contact} className="bx-za-btn">
              <ShieldCheck size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>Request Zoning &amp; Approval Check</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY ZONING & APPROVALS MATTER */}
      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow">COMPLIANCE ADVANTAGE</span>
          <h2 className="bx-h2">Why Verify Zoning &amp; Approvals with BhumeX?</h2>
        </div>
        <div className="bx-grid-2 bx-anim-card-group" style={{ marginTop: '2rem' }}>
          {WHY_ZONING.map(([num, title, desc]) => (
            <article className="bx-card bx-anim-card" key={num}>
              <div className="bx-card-meta"><span>{num}</span></div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* APPROVAL SCOPE & CORRIDORS */}
      <section className="bx-section bx-section--border">
        <div className="bx-split" style={{ alignItems: 'start' }}>
          <div>
            <span className="bx-eyebrow">WHAT WE VERIFY</span>
            <h2 className="bx-h2" style={{ marginBottom: '1.25rem' }}>Scope of Clearances</h2>
            <ul className="jll-bullets" style={{ marginBottom: 0 }}>
              {APPROVAL_SCOPE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="bx-eyebrow">BHUMEX FOCUS BELTS</span>
            <h2 className="bx-h2" style={{ marginBottom: '1.25rem' }}>Corridors We Cover</h2>
            <ul className="jll-bullets" style={{ marginBottom: 0 }}>
              {FOCUS_CORRIDORS.map((loc) => (
                <li key={loc}>{loc}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bx-section bx-section--border">
        <div className="bx-anim-text-group">
          <span className="bx-eyebrow">APPROVAL WORKFLOW</span>
          <h2 className="bx-h2">How It Works</h2>
        </div>
        <div className="bx-num-list" style={{ marginTop: '2rem' }}>
          {APPROVAL_STEPS.map(([num, title, desc]) => (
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

      <style>{styles}</style>
    </div>
  );
}

const styles = `
.bx-za-btn {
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

.bx-za-btn:hover {
  background: #6937d9;
  transform: translateY(-1px);
}
`;
