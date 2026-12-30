export interface LandPackage {
  tier: string;
  name: string;
  acres: string;
  priceBand: string;
  frontage: string;
  utilities: string;
  idealFor: string[];
  summary: string;
}

export interface UsageAllocation {
  label: string;
  share: number;
  note: string;
}

export interface CorridorRow {
  corridor: string;
  available: string;
  access: string;
  bestUse: string;
}

export interface OfferingExtra {
  stats: [string, string][];
  packages: LandPackage[];
  usage: UsageAllocation[];
  suitability: [string, string][];
  corridors: CorridorRow[];
}

export const offeringExtras: Record<string, OfferingExtra> = {
  logistics: {
    stats: [
      ['10 – 137 Acres', 'Indicative Parcel Range'],
      ['40 – 60 ft', 'Approach Road Width'],
      ['Grade-A / Industrial', 'Zoning Compatibility'],
      ['12 – 16 Weeks', 'Target Handover Window'],
    ],
    packages: [
      {
        tier: 'PACKAGE 01',
        name: 'Urban Last-Mile & Cross-Dock Hub',
        acres: '10 – 20 Acres',
        priceBand: '₹3.2 – ₹5.5 Cr / acre',
        frontage: '40 ft blacktop road',
        utilities: '3-phase power, borewell + water line ready',
        idealFor: ['E-commerce Sortation', 'Cold Chain', 'City Distribution'],
        summary:
          'Compact highway-linked land parcel engineered for fast truck turnaround, dock levellers, and rapid last-mile dispatch across Chennai metro.',
      },
      {
        tier: 'PACKAGE 02',
        name: 'Regional 3PL Distribution Park',
        acres: '25 – 60 Acres',
        priceBand: '₹2.5 – ₹4.2 Cr / acre',
        frontage: '60 ft approach road',
        utilities: '11/33 kV substation corridor, fire-water tank provision',
        idealFor: ['3PL Operators', 'Auto Spare Parts', 'FMCG Hubs'],
        summary:
          'Balanced contiguous site designed for multi-bay PEB warehouses (40–55% ground coverage), dedicated container parking, and 24×7 freight movement.',
      },
      {
        tier: 'PACKAGE 03',
        name: 'Mega Freight & Multi-Modal Logistics Campus',
        acres: '80 – 137 Acres',
        priceBand: 'Price on Request',
        frontage: 'Dual 60 ft internal & highway access',
        utilities: 'High-tension power corridor, storm-water drainage grid',
        idealFor: ['Built-to-Suit Parks', 'Inland Container Depots', 'National Hubs'],
        summary:
          'Master-plannable flagship parcel in the Sriperumbudur–Thiruvallur belt supporting phased sheds, driver rest zones, weighbridges, and ancillary offices.',
      },
    ],
    usage: [
      { label: 'Warehouse & PEB Built-Up Footprint', share: 50, note: 'Clear height 10–14 m sheds with FM2 flooring' },
      { label: 'Internal Roads, Aprons & Turning Radius', share: 25, note: '35–40 m truck turning & 40-ft container bays' },
      { label: 'Container Staging & Trailer Parking', share: 10, note: 'Dedicated inbound/outbound queuing lanes' },
      { label: 'Greenbelt, Buffers & Setbacks', share: 10, note: 'Statutory perimeter landscaping & rainwater recharge' },
      { label: 'Utilities, STP, Fire Tank & Admin Block', share: 5, note: 'Substation yard, security gate, weighbridge' },
    ],
    suitability: [
      ['Highway Connectivity', 'Within 1–5 km of NH48 / CPRR / State Highway freight arteries.'],
      ['Container Compatibility', 'Designed for 40-ft high-cube trailers with minimal urban choke points.'],
      ['Title & Conversion', 'Single-window due diligence for industrial/logistics land-use conversion.'],
      ['Workforce Access', 'Established picker/packer and supervisor catchment within 15–20 km.'],
    ],
    corridors: [
      { corridor: 'Mannur (Thiruvallur)', available: '137 Acres (9 plots)', access: '60 ft road · CPRR Belt', bestUse: 'Mega 3PL & Freight Park' },
      { corridor: 'Valasaivettikadu', available: '105 Acres', access: '40 ft road · 3 km to Hyundai Glovis', bestUse: 'Auto & Cold-Chain Hub' },
      { corridor: 'Pondur (Near Sriperumbudur)', available: '50 Acres', access: 'NH48 Feeder Corridor', bestUse: 'Regional Distribution' },
      { corridor: 'Vikkravandi Junction', available: 'Custom Aggregation', access: 'NH32 / NH38 Intersection', bestUse: 'South TN Transshipment' },
    ],
  },
  manufacturing: {
    stats: [
      ['15 – 200 Acres', 'Indicative Parcel Range'],
      ['60 ft+', 'Heavy Vehicle Access'],
      ['General / Heavy Industrial', 'Zoning Class'],
      ['HT 33 / 110 kV', 'Power Feasibility'],
    ],
    packages: [
      {
        tier: 'PACKAGE 01',
        name: 'Light Engineering & Precision Unit',
        acres: '15 – 25 Acres',
        priceBand: '₹3.5 – ₹6.0 Cr / acre',
        frontage: '40–60 ft main road',
        utilities: '11 kV HT feeder, treated water tie-in',
        idealFor: ['CNC & Tooling', 'Electronics Assembly', 'Packaging'],
        summary: 'Ready-to-develop industrial plot with clean rectangular geometry suited for single-shift or 24×7 precision production lines.',
      },
      {
        tier: 'PACKAGE 02',
        name: 'OEM Factory & Expansion Campus',
        acres: '40 – 80 Acres',
        priceBand: '₹4.5 – ₹6.5 Cr / acre',
        frontage: 'Direct on-road frontage',
        utilities: '33 kV dedicated bay, ETP/STP footprint planned',
        idealFor: ['Auto Components', 'Heavy Machinery', 'EV Sub-Assemblies'],
        summary: 'High-visibility parcel opposite established anchors supporting main production bay, R&D block, employee canteen, and future Phase-II expansion.',
      },
      {
        tier: 'PACKAGE 03',
        name: 'Mega Manufacturing & Export Township',
        acres: '100 – 200 Acres',
        priceBand: 'Price on Request',
        frontage: 'Highway + internal ring road',
        utilities: '110 kV substation feasibility, industrial water corridor',
        idealFor: ['Anchor OEMs', 'Electronics Clusters', 'Defence Suppliers'],
        summary: 'Large contiguous land bank capable of hosting integrated manufacturing, supplier sheds, testing tracks, and captive solar rooftops.',
      },
    ],
    usage: [
      { label: 'Core Production Halls & Assembly Bays', share: 45, note: 'Crane-ready bays with heavy slab load capacity' },
      { label: 'Raw Material & Finished Goods Yard', share: 15, note: 'Covered/open storage adjacent to dispatch docks' },
      { label: 'Internal Roads & Logistics Circulation', share: 18, note: 'Segregated truck vs. employee movement lanes' },
      { label: 'Greenbelt & Environmental Buffer', share: 14, note: 'TNPCB-compliant boundary & air/noise buffer' },
      { label: 'Utilities, ETP/STP & Admin/R&D', share: 8, note: 'Power yard, compressor room, canteen & parking' },
    ],
    suitability: [
      ['Anchor Ecosystem', 'Proximity to Caterpillar, Hyundai, Foxconn and Tier-1 suppliers.'],
      ['Power & Water', 'High-load industrial power corridors and sustainable water assessments.'],
      ['Environmental Screening', 'Preliminary Orange/Green/Red category zoning compatibility review.'],
      ['Skilled Labour Pool', 'Easy access to ITI, polytechnic and engineering graduate talent.'],
    ],
    corridors: [
      { corridor: 'Melnallathur (Opp. Caterpillar)', available: '68 – 80 Acres', access: 'Direct Main Road Frontage', bestUse: 'Heavy OEM & Assembly' },
      { corridor: 'Kunnavakkam (Varanavasi)', available: '200 Acres (2 phases)', access: 'Industrial Corridor Road', bestUse: 'Mega Factory Campus' },
      { corridor: 'Sriperumbudur', available: '22 Acres', access: 'NH48 Industrial Belt', bestUse: 'Tier-1 Auto / Electronics' },
      { corridor: 'Cuddalore Belt', available: 'Custom Aggregation', access: 'Defence Corridor Zone', bestUse: 'Heavy & Process Industry' },
    ],
  },
};

const DEFAULT_EXTRA: OfferingExtra = {
  stats: [
    ['10 – 150 Acres', 'Indicative Parcel Range'],
    ['40 – 60 ft', 'Road Frontage'],
    ['Title-Verified', 'Due Diligence Standard'],
    ['Single-Window', 'Execution Support'],
  ],
  packages: [
    {
      tier: 'PACKAGE 01',
      name: 'Focused Entry Parcel',
      acres: '10 – 25 Acres',
      priceBand: 'Price on Request',
      frontage: '40 ft approach road',
      utilities: 'Power & water feasibility verified',
      idealFor: ['Single-Tenant Campus', 'Phase-I Pilot', 'Dedicated Facility'],
      summary: 'Contiguous land package suited for organisations entering Tamil Nadu with a lean, fast-track development timeline.',
    },
    {
      tier: 'PACKAGE 02',
      name: 'Growth & Multi-Block Site',
      acres: '30 – 70 Acres',
      priceBand: 'Price on Request',
      frontage: '60 ft main road frontage',
      utilities: 'Dedicated HT line & internal utility corridor',
      idealFor: ['Multi-Phase Expansion', 'Plotted Cluster', 'Anchor + Ancillary'],
      summary: 'Balanced site scale offering modular subdivision flexibility, shared infrastructure efficiency, and strong road visibility.',
    },
    {
      tier: 'PACKAGE 03',
      name: 'Flagship Master-Planned Bank',
      acres: '80 – 200 Acres',
      priceBand: 'Price on Request',
      frontage: 'Dual corridor access',
      utilities: 'Substation yard, drainage & greenbelt planned',
      idealFor: ['Integrated Park', 'Institutional Hub', 'Long-Term Land Bank'],
      summary: 'Large-format contiguous aggregation structured for outright acquisition, joint development, or phased build-to-suit delivery.',
    },
  ],
  usage: [
    { label: 'Primary Built-Up / Core Development Zone', share: 48, note: 'Flexible floorplate tailored to sector norms' },
    { label: 'Internal Roads & Circulation', share: 22, note: 'Heavy-duty spine roads with turning geometry' },
    { label: 'Parking, Staging & Support Zones', share: 10, note: 'Visitor, employee and service vehicle bays' },
    { label: 'Greenbelt, Open Space & Setbacks', share: 13, note: 'Statutory buffers and sustainable drainage' },
    { label: 'Utilities & Common Infrastructure', share: 7, note: 'Power yard, water treatment, security & admin' },
  ],
  suitability: [
    ['Corridor Timing', 'Positioned ahead of upcoming highway, rail and industrial infra upgrades.'],
    ['Clear Legal Title', 'Multi-decade encumbrance checks, survey alignment and documentation.'],
    ['Statutory Approvals', 'Zoning verification, conversion guidance and liaisoning roadmap.'],
    ['Scalable Utilities', 'Evaluated for power load, water yield, drainage and telecom readiness.'],
  ],
  corridors: [
    { corridor: 'Mannur (Thiruvallur)', available: '137 Acres', access: '60 ft road · CPRR Belt', bestUse: 'Integrated Industrial Park' },
    { corridor: 'Melnallathur', available: '68 – 80 Acres', access: 'Main Road Frontage', bestUse: 'Anchor & Ancillary Campus' },
    { corridor: 'Valasaivettikadu', available: '105 Acres', access: '40 ft road', bestUse: 'Multi-Use Logistics & Park' },
    { corridor: 'Thirumazhisai', available: '9 Acres', access: 'On-Road Frontage', bestUse: 'Commercial / Institutional' },
  ],
};

export function getOfferingExtra(slug: string): OfferingExtra {
  return offeringExtras[slug] ?? DEFAULT_EXTRA;
}
