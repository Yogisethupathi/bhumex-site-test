import type { Offering } from '../types/offering';

export const sectors: Offering[] = [
  { slug: 'manufacturing', title: 'Manufacturing', image: '/photo_2026-12-24_14-45-35 (2).webp', text: 'Land for manufacturing units, assembly plants and factory expansion.',
    points: ['Industrial campuses', 'Engineering facilities', 'Electronics and automotive supply'] },
  { slug: 'logistics', title: 'Logistics and warehousing', image: '/photo_2026-12-24_14-45-35.webp', text: 'Sites for storage, distribution and freight movement.',
    points: ['Warehouses and 3PL', 'Road access for freight', 'Supply chain operations'] },
  { slug: 'industrial-parks', title: 'Industrial and technology parks', image: '/photo_2026-12-24_14-45-36 (2).webp', text: 'Large parcels for plotted and multi-tenant development.',
    points: ['Plotted industrial development', 'MSME clusters', 'Multi-tenant infrastructure'] },
  { slug: 'vendor-parks', title: 'Vendor and ancillary parks', image: '/photo_2026-12-24_14-45-36 (2).webp', text: 'Space for suppliers, component makers and service partners.',
    points: ['Component manufacturers', 'Supplier parks', 'Service partners'] },
  { slug: 'healthcare-education', title: 'Healthcare and education', image: '/photo_2026-12-24_14-45-37.webp', text: 'Land for institutional campuses, subject to approvals.',
    points: ['Healthcare facilities', 'Training and education campuses', 'Support infrastructure'] },
  { slug: 'renewable-energy', title: 'Renewable energy', image: '/photo_2026-12-24_14-45-37 (2).webp', text: 'Land identification for renewable energy projects.',
    points: ['Acreage assessment', 'Environment and compliance review', 'Utility access'] },
];
