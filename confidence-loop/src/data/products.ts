// SYNTHETIC FIXTURES — fictional products and merchants for demo purposes only.
// Not retrieved from Shopify Catalog. See README "Integration status".

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface Product {
  id: string;
  title: string;
  merchantId: string;
  merchant: string;
  price: number;
  currency: 'USD';
  category: string;
  sizes: Size[];
  material: string;
  stretch: string;
  description: string;
  keywords: string[];
  matchReason: string;
  art: { color: string; accent: string; style: 'midi' | 'cowl' | 'longsleeve' };
  featured?: boolean;
  source: 'synthetic';
}

export const products: Product[] = [
  {
    id: 'demo-dress-001',
    title: 'Black Stretch Midi Dress',
    merchantId: 'urban-thread',
    merchant: 'Urban Thread Co.',
    price: 129,
    currency: 'USD',
    category: "Women's Dresses",
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: '95% polyester, 5% elastane',
    stretch: 'Moderate stretch',
    description: 'Fitted black midi dress suitable for formal or semi-formal occasions.',
    keywords: ['black', 'stretch', 'stretchy', 'midi', 'formal', 'dinner', 'fitted', 'dress'],
    matchReason: 'Black, moderate stretch, midi length for formal occasions — and under your $150 budget.',
    art: { color: '#1d1d1f', accent: '#3a3a3d', style: 'midi' },
    featured: true,
    source: 'synthetic',
  },
  {
    id: 'demo-dress-002',
    title: 'Cowl Neck Stretch Dress',
    merchantId: 'everly',
    merchant: 'Everly Collective',
    price: 148,
    currency: 'USD',
    category: "Women's Dresses",
    sizes: ['S', 'M', 'L'],
    material: '92% viscose, 8% elastane',
    stretch: 'High stretch',
    description: 'Draped cowl neckline in a soft jersey knit, knee length.',
    keywords: ['black', 'stretch', 'stretchy', 'cowl', 'dinner', 'evening', 'dress'],
    matchReason: 'Stretch jersey with an evening cowl neckline, just under $150. Limited sizes (S–L).',
    art: { color: '#26262b', accent: '#45454c', style: 'cowl' },
    source: 'synthetic',
  },
  {
    id: 'demo-dress-003',
    title: 'Long-Sleeve Stretch Midi Dress',
    merchantId: 'elan',
    merchant: 'Élan Maison',
    price: 118,
    currency: 'USD',
    category: "Women's Dresses",
    sizes: ['XS', 'S', 'M', 'L'],
    material: '70% rayon, 25% nylon, 5% spandex',
    stretch: 'Moderate stretch',
    description: 'Long-sleeve ribbed midi dress with a high neckline.',
    keywords: ['black', 'stretch', 'stretchy', 'midi', 'long-sleeve', 'formal', 'dress'],
    matchReason: 'Midi length with sleeves for cooler evenings; lowest price of the three.',
    art: { color: '#2b2a2e', accent: '#4a484f', style: 'longsleeve' },
    source: 'synthetic',
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
