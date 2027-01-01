import { useEffect, useState } from 'react';
import { NAVBAR_MENUS } from '../../data/navbarLinks';
import { paths } from '../../routes/paths';
import { DropdownNavigation, type DropdownNavItem } from '../ui/dropdown-navigation';
import bhumexMark from './bhumex-mark.webp';
import './Navbar.css';

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

const Icons = {
  Building: <svg {...iconProps}><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M16 10h.01M8 10h.01" /></svg>,
  Layers: <svg {...iconProps}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>,
  MapPin: <svg {...iconProps}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>,
  Shield: <svg {...iconProps}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  BarChart: <svg {...iconProps}><path d="M3 3v18h18" /><path d="M18 17V9M13 17V5M8 17v-3" /></svg>,
  Compass: <svg {...iconProps}><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>,
  Briefcase: <svg {...iconProps}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
  FileText: <svg {...iconProps}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>,
};

function buildSubMenus(
  label: string,
  iconA: React.ReactNode,
  iconB: React.ReactNode,
  itemLinks?: Record<string, string>
) {
  const data = NAVBAR_MENUS[label];
  if (!data) return undefined;
  const cols = [
    {
      title: data.title,
      items: data.items.map((item) => ({
        label: item,
        description: `Explore ${item.toLowerCase()}`,
        icon: iconA,
        link: itemLinks?.[item],
      })),
    },
  ];
  if (data.secondaryTitle && data.secondaryItems?.length) {
    cols.push({
      title: data.secondaryTitle,
      items: data.secondaryItems.map((item) => ({
        label: item,
        description: `${data.secondaryTitle} · ${item}`,
        icon: iconB,
        link: itemLinks?.[item],
      })),
    });
  }
  return cols;
}

const LAND_SUB_LINKS: Record<string, string> = {
  'Land Acquisition': paths.landAcquisition,
  'Joint Ventures': paths.jointVentures,
  'Zoning & Approvals': paths.zoningApprovals,
  'Feasibility Studies': paths.feasibilityStudies,
};

const SERVICES_SUB_LINKS: Record<string, string> = {
  'Transaction Advisory': paths.transactionAdvisory,
  'Valuation & Consulting': paths.valuationConsulting,
  'Project Management': paths.projectManagement,
  'Asset Management': paths.assetManagement,
  Commercial: paths.industries,
  Logistics: paths.industries,
  'Data Centres': paths.industries,
  Hospitality: paths.industries,
};

const PROPERTIES_SUB_LINKS: Record<string, string> = {
  'All Properties': paths.properties,
  'Grade-A Offices': paths.gradeAOffices,
  'Industrial Parks': paths.industrialParks,
  'Retail Spaces': paths.retailSpaces,
  Office: paths.officeType,
  'Industrial & Logistics': paths.industrialLogistics,
  Residential: paths.residentialType,
  'Mixed-Use': paths.mixedUse,
};

const INSIGHTS_SUB_LINKS: Record<string, string> = {
  'Research reports': paths.researchReports,
  'Thought leadership': paths.thoughtLeadership,
  'Market updates': paths.marketUpdates,
  'Case studies': paths.caseStudies,
  Office: paths.officeType,
  'Industrial and Logistics': paths.industrialLogistics,
  Residential: paths.residentialType,
};

const NAV_ITEMS: DropdownNavItem[] = [
  { id: 1, label: 'Home', link: paths.home },
  { id: 2, label: 'About', link: paths.about },
  { id: 3, label: 'Land', link: paths.land, subMenus: buildSubMenus('Land', Icons.MapPin, Icons.Compass, LAND_SUB_LINKS) },
  {
    id: 4,
    label: 'Services',
    link: paths.services,
    subMenus: buildSubMenus('Services', Icons.Briefcase, Icons.Shield, SERVICES_SUB_LINKS),
  },
  {
    id: 5,
    label: 'Properties',
    link: paths.properties,
    subMenus: buildSubMenus('Properties', Icons.Building, Icons.Layers, PROPERTIES_SUB_LINKS),
  },
  { id: 6, label: 'Insights', link: paths.insights, subMenus: buildSubMenus('Insights', Icons.BarChart, Icons.FileText, INSIGHTS_SUB_LINKS) },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Hysteresis around 80px prevents any flicker near the threshold
      setScrolled((prev) => (prev ? y > 64 : y >= 80));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`nav-wrap navbar${scrolled ? ' scrolled' : ''}`}>
      <DropdownNavigation
        logo={
          <img
            src={bhumexMark}
            alt="Bhumex"
            className="navbar__logo-img"
          />
        }
        navItems={NAV_ITEMS}
        ctaLabel="Contact"
        ctaLink={paths.contact}
      />
    </div>
  );
}
