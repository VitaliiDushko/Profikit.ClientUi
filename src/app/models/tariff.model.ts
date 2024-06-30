export interface ProfikitTariff {
  id: string;
  price: number;
  productRate: number;
  scanFrequencyRate: number;
  competitorRate: number;
  profileRate: number;
  isBaseTariff: boolean;
  expiryDate: Date;
}
