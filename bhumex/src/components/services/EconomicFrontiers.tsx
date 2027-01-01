import { useEffect, useRef, useState } from 'react';
import { Navigation } from 'lucide-react';
import './EconomicFrontiers.css';

const FRONTIERS = [
  {
    num: '01',
    location: 'Thiruvallur',
    title: '»MANNUR«',
    desc: 'CPRR growth belt with strong industrial and logistics potential',
    image: '/frontier-mannur.webp',
    anim: 'ef-block--from-left',
    cls: 'ef-block--1',
  },
  {
    num: '02',
    location: 'Cuddalore',
    title: '»DEFENCE CORRIDOR«',
    desc: 'Influence zone for manufacturing and heavy industry',
    image: '/frontier-cuddalore.webp',
    anim: 'ef-block--from-right',
    cls: 'ef-block--2',
  },
  {
    num: '03',
    location: 'Vikkravandi',
    title: '»HIGHWAY LOGISTICS«',
    desc: 'Highway-led logistics intersection connecting major growth routes',
    image: '/frontier-vikkravandi.webp',
    anim: 'ef-block--from-left',
    cls: 'ef-block--3',
  },
  {
    num: '04',
    location: 'ECR Chennai',
    title: '»LIFESTYLE & TOURISM«',
    desc: 'Lifestyle, tourism and hospitality corridor with rising value',
    image: '/frontier-ecr.webp',
    anim: 'ef-block--from-right',
    cls: 'ef-block--4',
  },
];

const WHY_ROADS = [
  'Freight turnaround improves',
  'Labor mobility increases',
  'Utility access strengthens',
  'Future congestion is reduced',
  'Land value multiplies',
];

export default function EconomicFrontiers() {
  const rootRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState<Record<string, boolean>>({});
  const base = import.meta.env.BASE_URL;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-ef-anim]'));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const key = (entry.target as HTMLElement).dataset.efAnim;
          if (!key) return;
          if (entry.isIntersecting) {
            setInView((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
          }
        });
      },
      { threshold: 0.18 }
    );

    nodes.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="ef-section" ref={rootRef}>
      <div className="ef-inner">
        <div className="ef-meta">
          <span>Bhumex Strategic Geography</span>
          <span>December 2026</span>
        </div>

        <div className="ef-heading-row">
          <span className="ef-hash" aria-hidden="true">#</span>
          <h2 className="ef-title">Economic Frontiers</h2>
        </div>
        <p className="ef-sub">
          Connectivity. Corridors. Growth. Strategic geography for the next expansion wave.
        </p>

        <div className="ef-stack">
          <span className="ef-sq ef-sq--1" aria-hidden="true" />
          <span className="ef-sq ef-sq--2" aria-hidden="true" />
          <span className="ef-sq ef-sq--3" aria-hidden="true" />
          <span className="ef-sq ef-sq--4" aria-hidden="true" />

          {FRONTIERS.map((item, i) => {
            const photoFirst = item.num === '04';
            const copy = (
              <div className="ef-copy">
                <span className="ef-eyebrow">{item.location}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
            const media = (
              <div className="ef-media">
                <img src={`${base}${item.image.replace(/^\//, '')}`} alt={item.location} />
                <span className="ef-num">{item.num}</span>
              </div>
            );

            return (
              <article
                key={item.num}
                data-ef-anim={item.num}
                className={`ef-block ${item.cls} ${item.anim}${inView[item.num] ? ' is-in' : ''}`}
                style={{ transitionDelay: `${i * 110}ms` }}
              >
                {photoFirst ? (
                  <>
                    {media}
                    {copy}
                  </>
                ) : (
                  <>
                    {copy}
                    {media}
                  </>
                )}
              </article>
            );
          })}

          <div
            data-ef-anim="roads"
            className={`ef-roads${inView.roads ? ' is-in' : ''}`}
            style={{ transitionDelay: '220ms' }}
          >
            <h3>»Why Roads Matter«</h3>
            <ul className="!ml-0 list-none">
              {WHY_ROADS.map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <Navigation size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <p>BhumeX builds the intelligence layer before the expansion wave arrives.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
