import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import ScrollProgress from '../components/common/ScrollProgress';
import FloatingSocials from '../components/common/FloatingSocials';
import BhumexFooter from '../components/common/footer/BhumexFooter';
import { paths } from '../routes/paths';

export default function MainLayout() {
  const { pathname } = useLocation();
  const is3DViewer = pathname === paths.land3d;

  useEffect(() => {
    if (pathname === paths.land && sessionStorage.getItem('bhumex_land_scroll')) {
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  if (is3DViewer) {
    return (
      <main style={{ minHeight: '100dvh' }}>
        <Outlet />
      </main>
    );
  }

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <FloatingSocials />
      {pathname !== paths.home && pathname !== paths.properties && (
        <div className="topbar" aria-hidden="true" />
      )}
      <main><Outlet /></main>
      <BhumexFooter />
    </>
  );
}
