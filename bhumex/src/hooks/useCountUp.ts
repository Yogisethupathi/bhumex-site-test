import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers GSAP 3 + ScrollTrigger whole-number count-up animations (1 -> data-target)
 * for every `[data-target]` element inside `root`.
 * Final values are rendered initially in the DOM so content remains visible if JS fails.
 */
export function registerCountUp(root: HTMLElement) {
  const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-target]'));
  if (!elements.length) return;

  // Batch all layout reads before any DOM writes to avoid forced reflows.
  const widths = elements.map((el) => el.getBoundingClientRect().width);

  elements.forEach((el, index) => {
    const raw = el.getAttribute('data-target') || '';
    const target = parseInt(raw, 10);
    if (Number.isNaN(target)) return;

    const padWidth = Number(el.getAttribute('data-pad') || 0);
    const useComma = el.getAttribute('data-format') === 'comma';

    const formatValue = (n: number) => {
      if (useComma) return n.toLocaleString('en-US');
      if (padWidth > 0) return String(n).padStart(padWidth, '0');
      return String(n);
    };

    const finalWidth = widths[index];
    if (finalWidth > 0) {
      el.style.minWidth = `${Math.ceil(finalWidth)}px`;
    }

    const startVal = target >= 1 ? 1 : 0;
    const counter = { val: startVal };

    gsap.to(counter, {
      val: target,
      duration: 2,
      ease: 'power1.out',
      snap: { val: 1 },
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
      onStart: () => {
        el.textContent = formatValue(startVal);
      },
      onUpdate: () => {
        el.textContent = formatValue(Math.round(counter.val));
      },
      onComplete: () => {
        el.textContent = formatValue(target);
      },
    });
  });
}

export function useCountUp(rootRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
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
