import { useRef } from 'react';
import OfferingCard from '../components/common/OfferingCard';
import { sectors } from '../data/industries';
import { paths } from '../routes/paths';
import { useStaggerReveal } from '../hooks/useStaggerReveal';
import { usePageMeta } from '../hooks/usePageMeta';

export default function IndustriesPage() {
  usePageMeta({
    title: 'Industries Supported | BhumeX',
    description:
      'Industrial land solutions tailored for manufacturing, logistics, warehousing, renewable energy, healthcare, and technology parks in Tamil Nadu.',
  });
  const gridRef = useRef<HTMLDivElement>(null);
  const revealed = useStaggerReveal(gridRef);

  return (
    <section className="plain">
      <h2>Industries we support</h2>
      <div
        ref={gridRef}
        className={`three stagger-grid${revealed ? ' is-revealed' : ''}`}
      >
        {sectors.map((s, i) => (
          <div
            key={s.slug}
            className="stagger-card"
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <OfferingCard item={s} to={`${paths.industries}/${s.slug}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
