export interface CompetitorsProduct {
  id: string;
  name: string;
  position: number;
  isOwn: boolean;
  competitorName: string;
  currentPrice: number;
  previousPrice: number;
  clientDifference: number;
  averageDifference: number;
  lastCheck: Date;
  lastPriceChanged: Date;
  isFreeDelivery: boolean;
  linkToIcon: string;
  isAvailable: boolean;
  linkToProduct: string;
}
