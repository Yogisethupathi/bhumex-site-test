import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import BhumexLoader from '../components/common/BhumexLoader';
import { sectors } from '../data/industries';
import { paths } from './paths';

const HomePage = lazy(() => import('../pages/HomePage'));

function SuspenseSignal({ onChange }: { onChange: (delta: number) => void }) {
  useEffect(() => {
    onChange(1);
    return () => onChange(-1);
  }, [onChange]);
  return null;
}

function isDevLoaderPreview(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') return false;
  return (
    window.location.search.includes('loaderPreview=1') ||
    window.location.hash.includes('loaderPreview=1')
  );
}

const AboutPage = lazy(() => import('../pages/AboutPage'));
const PropertiesPage = lazy(() => import('../pages/PropertiesPage'));
const PropertyCategoryPage = lazy(() => import('../pages/PropertyCategoryPage'));
const PropertyDetailPage = lazy(() => import('../pages/PropertyDetailPage'));
const ServicesPage = lazy(() => import('../pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('../pages/ServiceDetailPage'));
const AdvisoryServicePage = lazy(() => import('../pages/AdvisoryServicePage'));
const LandPage = lazy(() => import('../pages/LandPage'));
const LandAcquisitionPage = lazy(() => import('../pages/LandAcquisitionPage'));
const JointVenturePage = lazy(() => import('../pages/JointVenturePage'));
const ZoningApprovalsPage = lazy(() => import('../pages/ZoningApprovalsPage'));
const FeasibilityStudiesPage = lazy(() => import('../pages/FeasibilityStudiesPage'));
const Land3DPage = lazy(() => import('../pages/Land3DPage'));
const InsightsPage = lazy(() => import('../pages/InsightsPage'));
const InsightTopicPage = lazy(() => import('../pages/InsightTopicPage'));
const InsightDetailPage = lazy(() => import('../pages/InsightDetailPage'));
const IndustriesPage = lazy(() => import('../pages/IndustriesPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const SiteDetailView = lazy(() => import('../components/property/SiteDetailView'));
const OfferingDetailPage = lazy(() => import('../pages/OfferingDetailPage'));

export default function AppRoutes() {
  const [initialPending, setInitialPending] = useState(
    () => typeof document !== 'undefined' && document.readyState !== 'complete'
  );
  const [suspenseCount, setSuspenseCount] = useState(0);
  const [showLoader, setShowLoader] = useState(() => initialPending || isDevLoaderPreview());

  useEffect(() => {
    if (!initialPending) return;
    const onLoad = () => setInitialPending(false);
    window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, [initialPending]);

  const handleSuspenseChange = useCallback((delta: number) => {
    setSuspenseCount((c) => {
      const next = Math.max(0, c + delta);
      if (next > 0) setShowLoader(true);
      return next;
    });
  }, []);

  const loaderActive = initialPending || suspenseCount > 0 || isDevLoaderPreview();

  return (
    <>
      {showLoader && (
        <BhumexLoader
          active={loaderActive}
          onExited={() => {
            if (!loaderActive) setShowLoader(false);
          }}
        />
      )}
      <Suspense fallback={<SuspenseSignal onChange={handleSuspenseChange} />}>
        <Routes>
      <Route element={<MainLayout />}>
        <Route path={paths.home} element={<HomePage />} />
        <Route path={paths.about} element={<AboutPage />} />
        <Route path={paths.properties} element={<PropertiesPage />} />
        <Route path="/properties/category/:slug" element={<PropertyCategoryPage />} />
        <Route path={`${paths.properties}/:slug`} element={<PropertyDetailPage />} />
        <Route path={paths.services} element={<ServicesPage />} />
        <Route path={paths.transactionAdvisory} element={<AdvisoryServicePage fixedSlug="transaction-advisory" />} />
        <Route path={paths.valuationConsulting} element={<AdvisoryServicePage fixedSlug="valuation-consulting" />} />
        <Route path={paths.projectManagement} element={<AdvisoryServicePage fixedSlug="project-management" />} />
        <Route path={paths.assetManagement} element={<AdvisoryServicePage fixedSlug="asset-management" />} />
        <Route path={`${paths.services}/:slug`} element={<ServiceDetailPage />} />
        <Route path={paths.land} element={<LandPage />} />
        <Route path={paths.landAcquisition} element={<LandAcquisitionPage />} />
        <Route path={paths.jointVentures} element={<JointVenturePage />} />
        <Route path={paths.zoningApprovals} element={<ZoningApprovalsPage />} />
        <Route path={paths.feasibilityStudies} element={<FeasibilityStudiesPage />} />
        <Route path={paths.land3d} element={<Land3DPage />} />
        <Route path={paths.insights} element={<InsightsPage />} />
        <Route path="/insights/topic/:slug" element={<InsightTopicPage />} />
        <Route path={`${paths.insights}/:slug`} element={<InsightDetailPage />} />
        <Route path={paths.industries} element={<IndustriesPage />} />
        <Route path={paths.contact} element={<ContactPage />} />
        <Route path="/site/:slug" element={<SiteDetailView />} />
        <Route path={`${paths.industries}/:slug`} element={<OfferingDetailPage items={sectors} back={paths.industries} />} />
        <Route path="*" element={<Navigate to={paths.home} replace />} />
      </Route>
      </Routes>
    </Suspense>
    </>
  );
}
