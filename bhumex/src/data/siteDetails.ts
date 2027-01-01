export interface SiteDetail {
  title: string;
  subtitle: string;
  snapshot: [string, string][];
  advantageTitle: string;
  advantageDesc: string;
  advantageImage?: string;
  highlights: [string, string, string][];
  highlightImages?: string[];
  possibilities: [string, string][];
  valueProposition: string;
  banner: string;
}

export const siteDetails: Record<string, SiteDetail> = {
  melnallathur: {
    title: 'MELNALLATHUR INDUSTRIAL LAND PARCEL',
    subtitle: 'Strategic On-Road Land Opportunity Opposite Caterpillar',
    snapshot: [
      ['Location', 'Melnallathur'],
      ['Landmark', 'Opposite Caterpillar India Pvt. Ltd. - Gate No. 2'],
      ['Property Type', 'On-road land parcel'],
      ['Total Extent', '80 Acres'],
      ['Quoted Rate', '₹6 Crore per Acre'],
      ['Value', '₹480 Crore'],
    ],
    advantageTitle: 'STRATEGIC LOCATION ADVANTAGE',
    advantageDesc:
      'Positioned directly opposite Caterpillar India Pvt. Ltd. in a high-growth industrial belt. On-road frontage ensures superior accessibility, brand visibility and development potential.',
    advantageImage: '/photo_2026-12-24_14-45-35 (2).webp',
    highlights: [
      ['01', 'Industrial Neighbourhood Advantage', 'Presence of Caterpillar in the immediate vicinity strengthens industrial credibility. Suitable for manufacturing, warehousing, vendor parks and allied developments.'],
      ['02', 'On-Road Property', 'Direct road access makes the parcel highly suitable for logistics movement, industrial operations, employee access and infrastructure planning.'],
      ['03', 'Large Contiguous Land Size', '80 acres available to support industrial parks, factory campuses, logistics hubs, warehousing clusters or corporate expansion facilities.'],
      ['04', 'Strategic Corporate Fit', 'Visibility, accessibility, expansion flexibility and proximity to an established industrial ecosystem make this ideal for corporate land acquisition.'],
    ],
    highlightImages: [
      '/photo_2026-12-24_14-45-35 (2).webp',
      '/photo_2026-12-24_14-45-35.webp',
      '/melnallathur.webp',
      '/photo_2026-12-24_14-45-36 (2).webp',
    ],
    possibilities: [
      ['Industrial Campus', 'Manufacturing unit, assembly plant, engineering facility or factory expansion.'],
      ['Vendor / Ancillary Parks', 'Ideal for suppliers, component manufacturers and service partners.'],
      ['Logistics & Warehousing', 'Storage, distribution, freight movement and supply chain operations.'],
      ['Industrial Park', 'Plotted industrial development, MSME cluster or multi-tenant infrastructure.'],
      ['Institutional / Commercial', 'Subject to approvals - training, commercial or support infrastructure.'],
    ],
    valueProposition:
      'This parcel offers a rare combination of large land extent, on-road access, industrial surroundings and immediate corporate landmark visibility. For organisations evaluating long-term expansion, this land provides the foundation to build a scalable industrial or logistics asset in a strategic location.',
    banner:
      'An 80-acre on-road industrial land opportunity positioned opposite Caterpillar - built for scale, access and long-term enterprise growth.',
  },
  valasaivetikadu: {
    title: 'VALASAIVETIKADU INDUSTRIAL LAND PARCEL',
    subtitle: 'Strategic Land Opportunity Adjoining Ecobox, Near Hyundai Glovis',
    snapshot: [
      ['Location', 'Valasaivetikadu'],
      ['Landmark', 'Adjoining to Ecobox. 3km from Hyundai Glovis.'],
      ['Property Type', 'On-road land parcel'],
      ['Total Extent', '105 Acres'],
      ['Frontage', '40 ft road'],
      ['Price per Acre', 'Rs.2.75 Cr (Part) / Rs.2.50 Cr (Full)'],
    ],
    advantageTitle: 'STRATEGIC LOCATION ADVANTAGE',
    advantageDesc:
      'Adjoining Ecobox and just 3km from Hyundai Glovis, this 105-acre on-road parcel sits in an active industrial and logistics corridor with 40 ft road frontage.',
    advantageImage: '/photo_2026-12-24_14-45-36 (2).webp',
    highlights: [
      ['01', 'Strategic Industrial Proximity', 'Adjoining Ecobox and just 3km from Hyundai Glovis, the parcel benefits from an established industrial corridor with proven demand for warehousing and logistics infrastructure.'],
      ['02', '40 ft Road Frontage', 'Direct 40 ft road access ensures seamless connectivity for heavy vehicle movement, logistics operations and workforce commute - critical for industrial-grade developments.'],
      ['03', 'Large Contiguous Land Size', '105 acres available as a single contiguous parcel - ideal for industrial parks, factory campuses, logistics hubs, warehousing clusters or large-scale corporate expansion.'],
      ['04', 'Flexible Pricing Structure', 'Priced at Rs.2.75 Cr per acre for partial acquisition or Rs.2.50 Cr per acre for full purchase - offering flexibility for phased or outright investment strategies.'],
    ],
    highlightImages: [
      '/photo_2026-12-24_14-45-36 (2).webp',
      '/photo_2026-12-24_14-45-35.webp',
      '/valasai.webp',
      '/photo_2026-12-24_14-45-35 (2).webp',
    ],
    possibilities: [
      ['Logistics & Automotive Hub', 'Distribution and assembly operations leveraging proximity to Ecobox and Hyundai Glovis.'],
      ['Grade-A Warehousing', 'High-bay storage, cold-chain, and freight staging along the 40 ft road frontage.'],
      ['Supply-Chain & Vendor Park', 'Dedicated supplier clusters serving OEMs and Tier-1 automotive manufacturers nearby.'],
      ['Built-to-Suit Campus', '105 contiguous acres suited for phased or full-scale single-tenant industrial facilities.'],
      ['Allied Support Zone', 'Fleet parking, container yards, and utility infrastructure subject to statutory approvals.'],
    ],
    valueProposition:
      'This 105-acre parcel offers a rare combination of large land extent, 40 ft road frontage, proximity to Ecobox and Hyundai Glovis, and flexible pricing. For organisations evaluating long-term expansion, this land provides the foundation to build a scalable industrial or infrastructure-led development in a strategically active corridor.',
    banner:
      'A 105-acre on-road industrial land opportunity adjoining Ecobox - built for scale, access and long-term enterprise growth.',
  },
};
