// SYNTHETIC, ILLUSTRATIVE POLICIES — not statements about any real Shopify merchant.
// `null` means the policy is unknown and is rendered as "Not available".

export interface MerchantPolicy {
  returnWindowDays: number | null;
  returnShipping: string | null;
  freeShippingThreshold: number | null;
  standardShipping: number | null;
  deliveryEstimate: string | null;
  priceAdjustment: string | null;
  sizeGuide: { size: string; bust: string; waist: string; hip: string }[] | null;
  care: string | null;
  construction: string | null;
  merchantPhotos: string[];
}

export const merchantPolicies: Record<string, MerchantPolicy> = {
  'urban-thread': {
    returnWindowDays: 30,
    returnShipping: 'Buyer pays return shipping',
    freeShippingThreshold: 150,
    standardShipping: 9.95,
    deliveryEstimate: null, // Unknown until destination is provided.
    priceAdjustment:
      'Example policy: 7-day price adjustment on eligible markdowns. Final-sale merchandise excluded.',
    // Body-measurement guidance only — NOT garment measurements (that is the initial gap).
    sizeGuide: [
      { size: 'XS', bust: '31–32"', waist: '24–25"', hip: '34–35"' },
      { size: 'S', bust: '33–34"', waist: '26–27"', hip: '36–37"' },
      { size: 'M', bust: '35–36"', waist: '28–29"', hip: '38–39"' },
      { size: 'L', bust: '37–39"', waist: '30–32"', hip: '40–42"' },
      { size: 'XL', bust: '40–42"', waist: '33–35"', hip: '43–45"' },
    ],
    care: 'Machine wash cold, gentle cycle. Hang dry. Do not bleach.',
    construction: 'Fully lined bodice, invisible back zipper, double-stitched hem.',
    merchantPhotos: ['Front, studio light', 'Back, studio light', 'Fabric close-up'],
  },
  everly: {
    returnWindowDays: 14,
    returnShipping: null,
    freeShippingThreshold: null,
    standardShipping: null,
    deliveryEstimate: null,
    priceAdjustment: null,
    sizeGuide: null,
    care: 'Hand wash cold.',
    construction: null,
    merchantPhotos: ['Front, studio light'],
  },
  elan: {
    returnWindowDays: null,
    returnShipping: null,
    freeShippingThreshold: 100,
    standardShipping: null,
    deliveryEstimate: null,
    priceAdjustment: null,
    sizeGuide: null,
    care: null,
    construction: 'Ribbed knit, unlined.',
    merchantPhotos: ['Front, studio light', 'Side, studio light'],
  },
};
