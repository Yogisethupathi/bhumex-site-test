import { Link } from 'react-router-dom';
import { paths } from '../../routes/paths';
import './ClosingCta.css';

interface ClosingCtaProps {
  eyebrow?: string;
  headline?: string;
  buttonLabel?: string;
}

export default function ClosingCta({
  eyebrow = 'NEXT STEP',
  headline = 'Ready to plan your industrial footprint in Tamil Nadu?',
  buttonLabel = 'Contact Us',
}: ClosingCtaProps) {
  return (
    <section className="bx-section bx-section--border py-[clamp(3.25rem,6vw,5rem)]">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
        <div className="max-w-2xl">
          <span className="bx-eyebrow">{eyebrow}</span>
          <h2 className="bx-h2 m-0">{headline}</h2>
        </div>
        <Link to={paths.contact} className="bx-closing-cta-btn">
          <span>{buttonLabel}</span>
          <span aria-hidden="true" className="bx-closing-cta-btn__arrow">→</span>
        </Link>
      </div>
    </section>
  );
}
