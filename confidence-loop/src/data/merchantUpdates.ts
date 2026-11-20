// Seeded defaults for merchant-editable product information.
// Initially empty: the merchant has NOT provided garment measurements (the information gap).
export interface MerchantUpdate {
  garmentWaist: string;
  garmentLength: string;
  stretchDescription: string;
  updatedAt: string | null;
}

export const defaultMerchantUpdates: Record<string, MerchantUpdate> = {
  'demo-dress-001': { garmentWaist: '', garmentLength: '', stretchDescription: '', updatedAt: null },
};
