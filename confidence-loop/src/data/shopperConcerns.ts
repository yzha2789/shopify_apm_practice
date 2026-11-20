// SYNTHETIC SEEDED CONCERN EVENTS — 20 events, one per synthetic session + concern.
export type InsightConcern = 'fit_stretch' | 'fabric_quality' | 'returns_delivery';

export interface ConcernEvent {
  eventId: string;
  sessionId: string;
  productId: string;
  concern: InsightConcern;
  source: 'seeded';
}

const mk = (concern: InsightConcern, n: number, offset: number): ConcernEvent[] =>
  Array.from({ length: n }, (_, i) => ({
    eventId: `evt-${String(offset + i + 1).padStart(3, '0')}`,
    sessionId: `sess-${String(offset + i + 1).padStart(3, '0')}`,
    productId: 'demo-dress-001',
    concern,
    source: 'seeded' as const,
  }));

export const seededConcernEvents: ConcernEvent[] = [
  ...mk('fit_stretch', 9, 0),
  ...mk('fabric_quality', 7, 9),
  ...mk('returns_delivery', 4, 16),
];

export const insightConcernLabels: Record<InsightConcern, string> = {
  fit_stretch: 'Fit & Stretch',
  fabric_quality: 'Fabric Quality',
  returns_delivery: 'Returns & Delivery',
};
