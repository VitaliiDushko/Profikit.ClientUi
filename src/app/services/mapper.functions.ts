import { Good } from "../models/good.model";

export function mapGoods(goods: any): Good[] {
    
    (goods as Good[]).forEach(good => {
        good.lastCheck = new Date(good.lastCheck);
        good.lastPriceChanged = new Date(good.lastPriceChanged);
    })
    return goods;
}