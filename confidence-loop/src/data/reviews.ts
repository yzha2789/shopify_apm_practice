// SYNTHETIC FIXTURES — fictional, simulated order-linked feedback.
// These are NOT real customers and NOT verified purchases.
import type { Size } from './products';

export type Concern = 'fit' | 'appearance' | 'material' | 'purchase';
export type FitAssessment = 'runs_small' | 'true_to_size' | 'runs_large' | null;

export interface Review {
  reviewId: string;
  productId: string;
  rating: number;
  reviewText: string;
  reviewDate: string;
  purchasedSize: Size;
  reviewerHeight?: string;
  concernTags: Concern[];
  insightTags: string[];
  fitAssessment: FitAssessment;
  imageRef?: string;
  orderLinkedDemoStatus: 'simulated_order_link';
  incentiveDisclosureStatus: 'none_disclosed' | 'free_product_disclosed';
  sourceType: 'synthetic';
}

const base = {
  productId: 'demo-dress-001',
  orderLinkedDemoStatus: 'simulated_order_link' as const,
  sourceType: 'synthetic' as const,
};

export const reviews: Review[] = [
  { ...base, reviewId: 'r01', rating: 4, purchasedSize: 'M', reviewerHeight: "5'6\"", reviewDate: '2026-10-02', concernTags: ['fit', 'material'], insightTags: ['runs-small', 'good-stretch'], fitAssessment: 'runs_small', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'I usually wear medium, but this dress feels tight around the waist. The material has some stretch, so it was still wearable for a few hours.' },
  { ...base, reviewId: 'r02', rating: 5, purchasedSize: 'S', reviewerHeight: "5'4\"", reviewDate: '2026-09-21', concernTags: ['appearance'], insightTags: ['matches-photos', 'shinier'], fitAssessment: null, incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'The dress looks almost exactly like the photos, although the fabric is shinier in daylight.' },
  { ...base, reviewId: 'r03', rating: 4, purchasedSize: 'M', reviewerHeight: "5'9\"", reviewDate: '2026-09-15', concernTags: ['fit', 'material'], insightTags: ['short-length', 'good-stretch'], fitAssessment: 'true_to_size', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Comfortable fabric and beautiful design, but the length was shorter than I expected. Hits just below the knee on me.' },
  { ...base, reviewId: 'r04', rating: 3, purchasedSize: 'S', reviewerHeight: "5'3\"", reviewDate: '2026-10-11', concernTags: ['fit'], insightTags: ['runs-small'], fitAssessment: 'runs_small', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Snug across the bust and waist. I am normally a solid small and would size up next time.' },
  { ...base, reviewId: 'r05', rating: 4, purchasedSize: 'L', reviewDate: '2026-08-30', concernTags: ['fit'], insightTags: ['runs-small'], fitAssessment: 'runs_small', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Fitted through the waist and hips — a little tighter than my other L dresses, but flattering.' },
  { ...base, reviewId: 'r06', rating: 2, purchasedSize: 'M', reviewerHeight: "5'7\"", reviewDate: '2026-10-19', concernTags: ['fit', 'purchase'], insightTags: ['runs-small', 'return-cost'], fitAssessment: 'runs_small', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Too tight at the waist so I returned it. The return was easy but I had to pay for return shipping myself.' },
  { ...base, reviewId: 'r07', rating: 5, purchasedSize: 'XS', reviewerHeight: "5'1\"", reviewDate: '2026-09-05', concernTags: ['fit'], insightTags: ['true-to-size'], fitAssessment: 'true_to_size', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Fits true to size for me. Midi length lands mid-calf since I am petite.' },
  { ...base, reviewId: 'r08', rating: 4, purchasedSize: 'M', reviewDate: '2026-10-25', concernTags: ['fit', 'material'], insightTags: ['runs-small', 'good-stretch'], fitAssessment: 'runs_small', incentiveDisclosureStatus: 'free_product_disclosed',
    reviewText: 'Runs a bit small at the waist, but the stretch makes it comfortable once it is on. (Received this item free for review.)' },
  { ...base, reviewId: 'r09', rating: 3, purchasedSize: 'L', reviewDate: '2026-08-12', concernTags: ['material', 'appearance'], insightTags: ['thin-fabric', 'shinier'], fitAssessment: null, incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Fabric is thinner than I expected and has more sheen than the photos suggest. Fine for one evening.' },
  { ...base, reviewId: 'r10', rating: 4, purchasedSize: 'S', reviewerHeight: "5'5\"", reviewDate: '2026-11-02', concernTags: ['fit'], insightTags: ['runs-small'], fitAssessment: 'runs_small', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Slightly small in the waist. Not uncomfortable, but no room after dinner!' },
  { ...base, reviewId: 'r11', rating: 5, purchasedSize: 'M', reviewDate: '2026-10-07', concernTags: ['appearance', 'purchase'], insightTags: ['matches-photos', 'well-packaged'], fitAssessment: null, incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Exactly what I saw in the listing. Arrived folded neatly with no wrinkles.' },
  { ...base, reviewId: 'r12', rating: 4, purchasedSize: 'L', reviewerHeight: "5'8\"", reviewDate: '2026-09-28', concernTags: ['fit'], insightTags: ['runs-small'], fitAssessment: 'runs_small', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'I would say it runs half a size small. Good structure through the bodice.' },
  { ...base, reviewId: 'r13', rating: 5, purchasedSize: 'XS', reviewDate: '2026-10-30', concernTags: ['fit'], insightTags: ['true-to-size'], fitAssessment: 'true_to_size', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'True to size and very flattering. Wore it to a wedding rehearsal dinner.' },
  { ...base, reviewId: 'r14', rating: 3, purchasedSize: 'M', reviewerHeight: "5'6\"", reviewDate: '2026-11-08', concernTags: ['fit', 'material'], insightTags: ['runs-small', 'thin-fabric'], fitAssessment: 'runs_small', incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Tight at the waist and the fabric is a little thin — you can see the seams when it stretches.' },
  { ...base, reviewId: 'r15', rating: 4, purchasedSize: 'S', reviewDate: '2026-11-12', concernTags: ['purchase', 'appearance'], insightTags: ['well-packaged', 'matches-photos'], fitAssessment: null, incentiveDisclosureStatus: 'none_disclosed',
    reviewText: 'Looks like the pictures. Packaging was nice. I have not needed to return anything.' },
];

// Insight definitions. Counts are computed from the records above — never hardcoded.
export const insightDefs: Record<Concern, { tag: string; label: string }[]> = {
  fit: [
    { tag: 'runs-small', label: 'Runs slightly small' },
    { tag: 'true-to-size', label: 'True to size' },
    { tag: 'short-length', label: 'Shorter than expected' },
  ],
  appearance: [
    { tag: 'matches-photos', label: 'Looks like the photos' },
    { tag: 'shinier', label: 'Shinier than photos' },
  ],
  material: [
    { tag: 'good-stretch', label: 'Comfortable stretch' },
    { tag: 'thin-fabric', label: 'Fabric feels thin' },
  ],
  purchase: [
    { tag: 'return-cost', label: 'Paid for return shipping' },
    { tag: 'well-packaged', label: 'Arrived well packaged' },
  ],
};

export const reviewsFor = (productId: string) => reviews.filter((r) => r.productId === productId);
