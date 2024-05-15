import { Brand } from "../models/brand.model";
import { Category } from "../models/category.model";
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
    return products;
}

export function mapCategories(items: any): Category[] {
  (items as Category[]).forEach(item => {})
  return items;
}

export function mapBrands(items: any): Brand[] {
  (items as Brand[]).forEach(item => {})
  return items;
}