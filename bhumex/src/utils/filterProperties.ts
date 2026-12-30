import { properties } from '../data/properties';

export const sizes: Record<string, [number, number]> = {
  'Any size': [0, Infinity], 'Under 50 acres': [0, 49], '50 to 100 acres': [50, 100], 'Over 100 acres': [101, Infinity],
};
export const types = ['All types', 'Industrial', 'Logistics', 'Commercial'];

export function filterProperties(type: string, size: string) {
  const [min, max] = sizes[size] ?? sizes['Any size'];
  return properties.filter(p => (type === 'All types' || p.type === type) && p.acres >= min && p.acres <= max);
}
