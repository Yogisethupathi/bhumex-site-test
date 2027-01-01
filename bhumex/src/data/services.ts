import type { Offering } from '../types/offering';

export const services: Offering[] = [
  {
    slug: 'strategic-services',
    title: 'Strategic services',
    image: '/service-strategic.webp',
    text: 'Land aggregation, location intelligence and corridor analysis.',
    points: [
      'Acreage, road, water, power and labour mapping',
      'Logistics, environment and market demand review',
      'Corridor analysis before expansion becomes expensive',
    ],
  },
  {
    slug: 'legal-and-liaisoning',
    title: 'Legal and liaisoning',
    image: '/service-legal.webp',
    text: 'Title verification, approvals and compliance strategy.',
    points: [
      'Title, zoning and litigation checks',
      'Survey, registration and land conversion',
      'Approvals and compliance planning',
    ],
  },
  {
    slug: 'infrastructure',
    title: 'Infrastructure development',
    image: '/service-infra.webp',
    text: 'Industrial roads, utilities and logistics support.',
    points: [
      'Master planning',
      'Internal roads and utilities',
      'Logistics support',
    ],
  },
  {
    slug: 'expansion-models',
    title: 'Expansion models',
    image: '/valasai.webp',
    text: 'Outright acquisition, JV development and lease structures.',
    points: [
      'Outright acquisition',
      'Joint venture development',
      'Lease structures',
    ],
  },
  {
    slug: 'integrated-delivery',
    title: 'Integrated delivery',
    image: '/mannur.webp',
    text: 'Single-window execution from site identification to handover.',
    points: [
      'Expansion demand and intelligence',
      'Strategic land identification',
      'Enterprise alignment and handover',
    ],
  },
];
