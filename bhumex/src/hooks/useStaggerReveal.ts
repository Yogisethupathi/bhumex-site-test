import { useEffect, useState, type RefObject } from 'react';

/**
 * Mirrors:
 *   gsap.from(cards, { y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
 *     scrollTrigger: { trigger: grid, start: "top 85%", once: true } });
 */
export function useStaggerReveal(ref: RefObject<HTMLElement | null>) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -15% 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [ref, revealed]);

  return revealed;
}
