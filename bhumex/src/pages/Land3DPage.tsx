import { useLocation, useNavigate } from 'react-router-dom';
import BhumeXProgression from '../components/progression/BhumeXProgression';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../routes/paths';

const SLUG_TO_INDEX: Record<string, number> = {
  mannur: 0,
  valasaivettikadu: 1,
  kunnavakkam: 2,
  melnallathur: 3,
};

export default function Land3DPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { siteSlug?: string; returnTo?: string } | null;
  const initialSiteIndex = state?.siteSlug ? SLUG_TO_INDEX[state.siteSlug] ?? 0 : 0;

  usePageMeta({
    title: 'Interactive 3D Site Explorer | BhumeX',
    description:
      'Explore BhumeX industrial sites in interactive 3D across Mannur, Valasaivettikadu, Varanavasi & Kunnavakkam, and Melnallathur.',
  });

  return (
    <BhumeXProgression
      initialSiteIndex={initialSiteIndex}
      onBack={() => navigate(state?.returnTo || paths.land)}
    />
  );
}
