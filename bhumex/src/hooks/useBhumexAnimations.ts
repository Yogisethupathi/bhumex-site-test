import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { registerCountUp } from './useCountUp';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared GSAP ScrollTrigger animations across BhumeX editorial pages:
 * - .bx-anim-image: clip-path + scale 1.06 -> 1 + fade reveal (0.85s, power3.out)
 * - .bx-anim-text: masked clip-path + upward text reveal (0.72s, stagger 0.08s, power3.out)
 * - .bx-anim-card-group / .bx-anim-card: card reveal (0.75s, stagger 0.08s, y: 22 -> 0)
 * - .bx-num-list / .bx-num-row: staggered step/timeline reveal (0.65s, stagger 0.08s)
 * - .bx-stats / .bx-stat: staggered stat reveal (0.6s, stagger 0.08s)
 * - .bx-stat-num[data-target]: subtle count-up animation
 */
export function useBhumexAnimations(rootRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const select = gsap.utils.selector(root);

        select('.bx-anim-image').forEach((el: HTMLElement) => {
          const target = el.querySelector('img') ?? el;
          gsap.fromTo(
            target,
            { scale: 1.06, opacity: 0.75, clipPath: 'inset(8% 0% 0% 0%)' },
            {
              scale: 1,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'transform,opacity,clipPath',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });

        select('.bx-anim-text-group').forEach((group: HTMLElement) => {
          const items = group.querySelectorAll('.bx-anim-text');
          if (!items.length) return;
          const isHero = group.classList.contains('bx-adv-hero__inner');
          gsap.fromTo(
            items,
            {
              opacity: 0,
              y: 18,
              clipPath: 'inset(0% 0% 100% 0%)',
            },
            {
              opacity: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.72,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity,clipPath',
              ...(isHero
                ? { delay: 0.06 }
                : {
                    scrollTrigger: {
                      trigger: group,
                      start: 'top 85%',
                      once: true,
                    },
                  }),
            }
          );
        });

        select('.bx-anim-card-group').forEach((group: HTMLElement) => {
          const cards = group.querySelectorAll('.bx-anim-card');
          if (!cards.length) return;
          gsap.from(cards, {
            opacity: 0,
            y: 22,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          });
        });

        select('.bx-num-list').forEach((list: HTMLElement) => {
          gsap.fromTo(
            list,
            { '--bx-tl-progress': 0 },
            {
              '--bx-tl-progress': 1,
              ease: 'none',
              scrollTrigger: {
                trigger: list,
                start: 'top 78%',
                end: 'bottom 70%',
                scrub: 0.25,
              },
            }
          );

          const rows = list.querySelectorAll('.bx-num-row');
          if (!rows.length) return;
          gsap.from(rows, {
            opacity: 0,
            y: 20,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: list,
              start: 'top 85%',
              once: true,
            },
          });
        });

        select('.bx-stats').forEach((strip: HTMLElement) => {
          const stats = strip.querySelectorAll('.bx-stat');
          if (!stats.length) return;
          gsap.from(stats, {
            opacity: 0,
            y: 16,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: strip,
              start: 'top 85%',
              once: true,
            },
          });
        });
      }, rootRef);

      return () => ctx.revert();
    });

    const countCtx = gsap.context(() => {
      registerCountUp(root);
    }, rootRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      countCtx.revert();
      mm.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
