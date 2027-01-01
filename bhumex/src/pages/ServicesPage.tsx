import { Fragment, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ClipboardList, Milestone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);
import ServiceCarousel from '../components/services/ServiceCarousel';
import EconomicFrontiers from '../components/services/EconomicFrontiers';
import KeySectorsMarquee from '../components/services/KeySectorsMarquee';
import content from '../data/bhumexContent.json';
import { useBhumexAnimations } from '../hooks/useBhumexAnimations';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialCta, FaqSection, HighlightHeading } from '../components/common/PagePrimitives';
import { HeadingIcon } from '../components/common/HeadingIcon';
import ClosingCta from '../components/common/ClosingCta';

export default function ServicesPage() {
  usePageMeta({
    title: 'Industrial Land & Infrastructure Services | BhumeX',
    description:
      'Strategic land acquisition, legal due diligence, statutory approvals, and industrial park infrastructure delivery across Tamil Nadu.',
  });
  const newSectionsRef = useRef<HTMLDivElement>(null);
  useBhumexAnimations(newSectionsRef);

  const { services, faqs } = content;
  const serviceFaqs = faqs.filter((f) => f.category === 'Services');

  useLayoutEffect(() => {
    const root = newSectionsRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const headlines = root.querySelectorAll<HTMLElement>('.bx-srv-headline');
      headlines.forEach((headline) => {
        const masks = headline.querySelectorAll<HTMLElement>('.bx-word-mask');
        const words = headline.querySelectorAll<HTMLElement>('.bx-word-inner');
        if (!words.length) return;

        gsap.fromTo(
          words,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: headline,
              start: 'top 88%',
              once: true,
            },
            onComplete: () => {
              masks.forEach((m) => {
                m.style.overflow = 'visible';
              });
            },
          }
        );
      });
    }, newSectionsRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <section className="about-home">
        <div className="about-block">
          <ServiceCarousel />
        </div>
        <EconomicFrontiers />
        <KeySectorsMarquee />
      </section>

      <div className="bx-page" ref={newSectionsRef}>
        {/* SECTION 01 — THE PROBLEM WE SOLVE */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">THE PROBLEM WE SOLVE</span>
            <h2 className="bx-h1 bx-anim-text">
              Land is the slowest part of any expansion. We make it the simplest.
            </h2>
            <p className="bx-lead bx-anim-text">
              Every factory, warehouse and campus starts with a piece of ground. Getting that ground right means the
              search, the paperwork and the site work. BhumeX handles all three under one roof.
            </p>
          </div>
          <div className="bx-grid-3 bx-anim-card-group" style={{ marginTop: '2.25rem' }}>
            <article className="bx-card bx-anim-card">
              <div className="bx-card-meta"><span>01 / SEARCH</span></div>
              <h3>Finding the right parcel</h3>
              <p>Scattered listings, brokers with half the facts, and site visits that go nowhere.</p>
              <p style={{ marginTop: '0.65rem', color: '#102336', fontWeight: 600 }}>
                One brief to us, a shortlist of parcels that match your size, corridor and use.
              </p>
            </article>
            <article className="bx-card bx-anim-card">
              <div className="bx-card-meta"><span>02 / PAPERWORK</span></div>
              <h3>Trusting the paperwork</h3>
              <p>Title gaps and old encumbrances tend to surface late — after money has moved.</p>
              <p style={{ marginTop: '0.65rem', color: '#102336', fontWeight: 600 }}>
                Title, EC, patta and zoning checked before you commit a rupee.
              </p>
            </article>
            <article className="bx-card bx-anim-card">
              <div className="bx-card-meta"><span>03 / SITE WORK</span></div>
              <h3>Getting it build-ready</h3>
              <p>Raw land still needs levelling, fencing, roads, power and water before work can begin.</p>
              <p style={{ marginTop: '0.65rem', color: '#102336', fontWeight: 600 }}>
                We develop the site&apos;s infrastructure, then hand it over ready to build.
              </p>
            </article>
          </div>
        </section>

        {/* SECTION 02 — OUR EXPERTISE */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">{services.eyebrow}</span>
            <HighlightHeading
              as="h2"
              className="bx-h1 bx-anim-text"
              text={services.heading}
              highlight={services.highlight}
            />
            <p className="bx-lead bx-anim-text">{services.intro}</p>
          </div>
        </section>

        {/* SECTION 02 — FIVE CORE SERVICES */}
        <section className="bx-section bx-section--border">
          <div className="bx-num-list">
            {services.items.map((srv) => (
              <article className="bx-num-row" key={srv.slug}>
                <div className="bx-num">{srv.number}</div>
                <div className={srv.asset ? 'bx-split' : ''} style={{ alignItems: 'start' }}>
                  <div className="bx-anim-text-group">
                    <h3
                      className="bx-h2 bx-srv-headline"
                      aria-label={srv.title}
                      style={{ fontSize: 'clamp(1.45rem, 2.3vw, 1.95rem)' }}
                    >
                      {srv.title.split(' ').map((word, idx, arr) => (
                        <Fragment key={`${srv.slug}-w-${idx}`}>
                          <span
                            className="bx-word-mask"
                            aria-hidden="true"
                            style={{
                              display: 'inline-block',
                              overflow: 'hidden',
                              verticalAlign: 'bottom',
                              paddingBottom: '0.12em',
                              marginBottom: '-0.12em',
                            }}
                          >
                            <span className="bx-word-inner" style={{ display: 'inline-block' }}>
                              {word}
                            </span>
                          </span>
                          {idx < arr.length - 1 ? ' ' : ''}
                        </Fragment>
                      ))}
                    </h3>
                    <p className="bx-lead bx-anim-text" style={{ fontSize: '0.98rem' }}>
                      {srv.summary}
                    </p>
                    <ul className="bx-bullets bx-anim-text">
                      {srv.scope.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <div className="bx-anim-text">
                      <EditorialCta label={srv.cta} to={`/services/${srv.slug}`} />
                    </div>
                  </div>

                  {srv.asset && (
                    <div>
                      <figure className="bx-media bx-media--contain bx-anim-image mx-auto w-full max-w-[640px]">
                        <img
                          src={srv.asset}
                          alt={srv.assetAlt}
                          loading="lazy"
                          style={{ aspectRatio: '16 / 10' }}
                        />
                      </figure>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 03 — EXECUTION ROADMAP */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group" style={{ marginBottom: '2rem' }}>
            <span className="bx-eyebrow bx-anim-text">EXECUTION ROADMAP</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={Milestone}>{services.roadmapHeading}</HeadingIcon></h2>
          </div>

          <figure className="bx-media bx-media--contain bx-anim-image mx-auto w-full max-w-[640px]">
            <img
              src={services.roadmapAsset}
              alt={services.roadmapAlt}
              width={1120}
              height={650}
              loading="lazy"
            />
          </figure>

          <div className="bx-stats bx-anim-card-group">
            {services.stages.map((st, idx) => (
              <div className="bx-stat bx-anim-card" key={st.name}>
                <span className="bx-eyebrow" style={{ marginBottom: '0.5rem' }}>
                  0{idx + 1} · {st.months}
                </span>
                <span
                  className="bx-stat-num"
                  style={{ fontSize: 'clamp(1.35rem, 2vw, 1.75rem)', color: '#102336' }}
                >
                  {st.name}
                </span>
              </div>
            ))}
          </div>
          <p className="bx-caption" style={{ marginTop: '1.25rem' }}>{services.timingDisclaimer}</p>
        </section>

        {/* SECTION 04 — HOW IT WORKS (FIVE STEPS) */}
        <section className="bx-section bx-section--border">
          <div className="bx-anim-text-group">
            <span className="bx-eyebrow bx-anim-text">HOW IT WORKS</span>
            <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={ClipboardList}>From brief to build-ready, in five steps.</HeadingIcon></h2>
          </div>
          <div className="bx-num-list" style={{ marginTop: '2rem' }}>
            {[
              ['01', 'STEP 01 OF 05 · BRIEF', 'Share your requirement', 'Size, location, budget, intended use and timeline. A short call is enough to get started.'],
              ['02', 'STEP 02 OF 05', 'Shortlist & site visit', 'We match parcels to your brief and walk you through them on the ground.'],
              ['03', 'STEP 03 OF 05', 'Due diligence', 'Title, EC, patta, zoning and approvals checked and explained before you commit.'],
              ['04', 'STEP 04 OF 05', 'Structure the deal', 'Outright purchase or joint venture — whichever fits the land and your plans.'],
              ['05', 'STEP 05 OF 05 · HANDOVER', 'Develop & hand over', 'Site infrastructure, registration support and a build-ready handover.'],
            ].map(([num, stepTag, title, body]) => (
              <article className="bx-num-row" key={num}>
                <div className="bx-num">{num}</div>
                <div className="bx-anim-text-group">
                  <span className="bx-eyebrow bx-anim-text">{stepTag}</span>
                  <h3 className="bx-h2 bx-anim-text" style={{ fontSize: 'clamp(1.35rem, 2.1vw, 1.75rem)' }}>
                    {title}
                  </h3>
                  <p className="bx-lead bx-anim-text" style={{ marginTop: '0.5rem' }}>{body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 05 — SERVICES FAQS */}
        <FaqSection title="Services & execution FAQs" items={serviceFaqs} />

        {/* SECTION 06 — CLOSING CTA */}
        <ClosingCta
          eyebrow="SERVICES DESK"
          headline="Discuss your site, compliance, or infrastructure requirements."
        />
      </div>
    </>
  );
}
