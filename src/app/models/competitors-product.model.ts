export interface CompetitorsProduct {
    id: string;
    position: number;
    competitorName: string;
    price: number;
    clientDifference: number;
    averageDifference: number;
    lastCheck: Date;
    lastPriceChanged: Date;
    isFreeDelivery: boolean;
}