import { lazy, Suspense } from 'react';
import Hero from '../components/home/Hero';
import HeroTextZoomSection from '../components/home/HeroTextZoomSection';
import { usePageMeta } from '../hooks/usePageMeta';

const AboutSection = lazy(() => import('../components/home/AboutSection'));
const ClosingCta = lazy(() => import('../components/common/ClosingCta'));

export default function HomePage() {
  usePageMeta({
    title: 'BhumeX — Industrial Land & Infrastructure in Tamil Nadu',
    description:
      'BhumeX delivers institutional industrial land, strategic site aggregation, legal liaisoning, and plug-and-play industrial infrastructure across Tamil Nadu.',
  });

  return (
    <>
      <Hero />
      <HeroTextZoomSection />
      <Suspense fallback={null}>
        <AboutSection />
        <ClosingCta
          eyebrow="START A CONVERSATION"
          headline="Strategic industrial land, ready for your next expansion."
        />
      </Suspense>
    </>
  );
}
