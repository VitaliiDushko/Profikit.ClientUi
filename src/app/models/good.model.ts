export interface Good {
  id: string;
  minPrice: number;
  maxPrice: number;
  averagePrice: number;
  clientPrice: number;
  category: string;
  brand: string;
  lastCheck: Date | null;
  lastPriceChanged: Date | null; //
  name: string;
  numberOfGoods: number;
  ranking: number; // by price (1st is cheapest)
  linkToImage: string;
  ownProductIsAvailable: boolean;
}
