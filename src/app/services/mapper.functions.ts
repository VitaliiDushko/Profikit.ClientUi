import { CompetitorsProduct } from "../models/competitors-product.model";
import { Good } from "../models/good.model";

export function mapGoods(goods: any): Good[] {
    
    (goods as Good[]).forEach(good => {
        good.lastCheck = new Date(good.lastCheck);
        good.lastPriceChanged = new Date(good.lastPriceChanged);
    })
    return goods;
}

export function mapCompetitorsProducts(products: any): CompetitorsProduct[] {
    (products as CompetitorsProduct[]).forEach(product => {
        product.lastCheck = new Date(product.lastCheck);
        product.lastPriceChanged = new Date(product.lastPriceChanged);
    })
    debugger;
    return products;
}