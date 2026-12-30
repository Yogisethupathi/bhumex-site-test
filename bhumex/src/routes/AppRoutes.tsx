import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import PropertiesPage from '../pages/PropertiesPage';
import PropertyDetailPage from '../pages/PropertyDetailPage';
import ServicesPage from '../pages/ServicesPage';
import ServiceDetailPage from '../pages/ServiceDetailPage';
import LandPage from '../pages/LandPage';
const Land3DPage = lazy(() => import('../pages/Land3DPage'));
import InsightsPage from '../pages/InsightsPage';
import InsightDetailPage from '../pages/InsightDetailPage';
import IndustriesPage from '../pages/IndustriesPage';
import ContactPage from '../pages/ContactPage';
import SiteDetailView from '../components/property/SiteDetailView';
import OfferingDetailPage from '../pages/OfferingDetailPage';
import { sectors } from '../data/industries';
import { paths } from './paths';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={paths.home} element={<HomePage />} />
        <Route path={paths.about} element={<AboutPage />} />
        <Route path={paths.properties} element={<PropertiesPage />} />
        <Route path={`${paths.properties}/:slug`} element={<PropertyDetailPage />} />
        <Route path={paths.services} element={<ServicesPage />} />
        <Route path={`${paths.services}/:slug`} element={<ServiceDetailPage />} />
        <Route path={paths.land} element={<LandPage />} />
        <Route
          path={paths.land3d}
          element={
            <Suspense fallback={<div style={{ height: '100dvh', background: '#102124' }} />}>
              <Land3DPage />
            </Suspense>
          }
        />
        <Route path={paths.insights} element={<InsightsPage />} />
        <Route path={`${paths.insights}/:slug`} element={<InsightDetailPage />} />
        <Route path={paths.industries} element={<IndustriesPage />} />
        <Route path={paths.contact} element={<ContactPage />} />
        <Route path="/site/:slug" element={<SiteDetailView />} />
        <Route path={`${paths.industries}/:slug`} element={<OfferingDetailPage items={sectors} back={paths.industries} />} />
        <Route path="*" element={<Navigate to={paths.home} replace />} />
      </Route>
    </Routes>
  );
}
