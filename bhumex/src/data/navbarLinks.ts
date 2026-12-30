export interface NavbarMenuData {
  title: string;
  items: string[];
  secondaryTitle: string;
  secondaryItems: string[];
  featured: { tag: string; title: string; desc: string };
  ctaLabel: string;
  ctaSub: string;
}

export const NAVBAR_MENUS: Record<string, NavbarMenuData> = {
  Properties: {
    title: 'Featured listings',
    items: ['All Properties', 'Grade-A Offices', 'Industrial Parks', 'Retail Spaces'],
    secondaryTitle: 'Property type',
    secondaryItems: ['Office', 'Industrial & Logistics', 'Residential', 'Mixed-Use'],
    featured: {
      tag: 'Featured Property',
      title: 'Prime Commercial & Industrial Assets',
      desc: 'Explore curated investment-grade properties across major growth corridors.',
    },
    ctaLabel: 'EXPLORE PROPERTIES',
    ctaSub: 'Find the right space for your next move',
  },
  Services: {
    title: 'Advisory & Services',
    items: ['Transaction Advisory', 'Valuation & Consulting', 'Project Management', 'Asset Management'],
    secondaryTitle: 'Sectors',
    secondaryItems: ['Commercial', 'Logistics', 'Data Centres', 'Hospitality'],
    featured: {
      tag: 'Advisory',
      title: 'End-to-End Real Estate Solutions',
      desc: 'Strategic guidance from acquisition and development to leasing and exit.',
    },
    ctaLabel: 'EXPLORE SERVICES',
    ctaSub: 'Partner with our specialist advisory teams',
  },
  Land: {
    title: 'Land Services',
    items: ['Land Acquisition', 'Joint Ventures', 'Zoning & Approvals', 'Feasibility Studies'],
    secondaryTitle: 'Land use',
    secondaryItems: ['Industrial Land', 'Residential Plots', 'Township Parcels'],
    featured: {
      tag: 'Land Advisory',
      title: 'Unlock High-Potential Land Parcels',
      desc: 'Strategic land aggregation, due diligence, and development structuring.',
    },
    ctaLabel: 'EXPLORE LAND',
    ctaSub: 'Discover strategic land opportunities',
  },
  Insights: {
    title: 'Featured content',
    items: ['Research reports', 'Thought leadership', 'Market updates', 'Case studies'],
    secondaryTitle: 'Property type',
    secondaryItems: ['Office', 'Industrial and Logistics', 'Residential'],
    featured: {
      tag: 'Research & Insights',
      title: 'Market Intelligence & Growth Corridors',
      desc: 'Data-backed perspectives shaping commercial and industrial real estate.',
    },
    ctaLabel: 'EXPLORE INSIGHTS',
    ctaSub: 'Get expert perspectives to guide your next move',
  },
  Industries: {
    title: 'Industries we serve',
    items: ['Manufacturing & Auto', 'E-Commerce & Logistics', 'IT & GCCs', 'Healthcare & Life Sciences'],
    secondaryTitle: 'Capabilities',
    secondaryItems: ['Site Selection', 'Build-to-Suit', 'Portfolio Strategy'],
    featured: {
      tag: 'Industries',
      title: 'Sector-Specific Real Estate Expertise',
      desc: 'Tailored solutions built around operational and supply-chain needs.',
    },
    ctaLabel: 'EXPLORE INDUSTRIES',
    ctaSub: 'See how we support your sector',
  },
};
