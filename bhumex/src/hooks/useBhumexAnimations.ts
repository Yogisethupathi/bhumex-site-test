import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { registerCountUp } from './useCountUp';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared GSAP ScrollTrigger animations for Properties, Services, Land, Insights, and About additions:
 * - .bx-anim-image: horizontal clip-path mask reveal (1.1s, power3.out)
 * - .bx-anim-text: staggered fade-up (0.8s, stagger 0.1s, y: 24 -> 0, power3.out)
 * - .bx-anim-card-group / .bx-anim-card: card reveal (0.8s, stagger 0.12s, y: 32 -> 0)
 * - .bx-stat-num[data-target]: subtle count-up animation
 */
export function useBhumexAnimations(rootRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const select = gsap.utils.selector(root);

      select('.bx-anim-image').forEach((el: HTMLElement) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'power3.out',
            clearProps: 'clipPath',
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
        gsap.from(items, {
          opacity: 0,
          y: 24,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            once: true,
          },
        });
      });

      select('.bx-anim-card-group').forEach((group: HTMLElement) => {
        const cards = group.querySelectorAll('.bx-anim-card');
        if (!cards.length) return;
        gsap.from(cards, {
          opacity: 0,
          y: 16,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            once: true,
          },
        });
      });

      registerCountUp(root);
    }, rootRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
