export interface GoodCardTall {
    id: string, //+
    minPrice: number; //+
    maxPrice: number; //+
    averagePrice: number;
    minPriceDev: number; //**NEW */
    maxPriceDev: number; //**NEW */
    averagePriceDev: number; //**NEW */
    clientPrice: number; //+
    category: string;//+
    brand: string; //+
    name: string; //+
    linkToImage: string;
}