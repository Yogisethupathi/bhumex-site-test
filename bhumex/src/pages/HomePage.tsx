import Hero from '../components/home/Hero';
import HeroTextZoomSection from '../components/home/HeroTextZoomSection';
import AboutSection from '../components/home/AboutSection';
import BhumeXEnquiry from '../components/home/BhumeXEnquiry';
import { usePageMeta } from '../hooks/usePageMeta';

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
      <AboutSection />
      <BhumeXEnquiry />
    </>
  );
}
