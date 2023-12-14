export interface Good {
    minPrice: number;
    maxPrice: number;
    clientPrice: number;
    category: string;
    brand: string;
    lastCheck: Date;
    lastPriceChanged: Date;
    name: string;
    numberOfGoods: number;
    ranking: number;
  }