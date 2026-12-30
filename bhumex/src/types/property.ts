export type PropertyType = 'Industrial' | 'Logistics' | 'Commercial';
export interface Property { name: string; acres: number; type: PropertyType; price: string; note: string; image?: string }

