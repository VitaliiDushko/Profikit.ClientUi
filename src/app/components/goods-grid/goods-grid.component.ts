import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoodCardComponent } from '../good-card/good-card.component';
import { Good } from '../../models/good.model';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'goods-grid',
  standalone: true,
  imports: [CommonModule, GoodCardComponent],
  templateUrl: './goods-grid.component.html',
  styleUrl: './goods-grid.component.scss'
})
export class GoodsGridComponent implements OnInit {
  
  goods: Good[] = [];

  constructor(private productsService: ProductsService) {
  }

  ngOnInit(): void {
    this.productsService.getProducts().subscribe(goods => {
      debugger;
      this.goods = goods;
    })
  }

  // goods: Good[] = [
  //   {
  //     minPrice: 1120.50,
  //     maxPrice: 1570.95,
  //     clientPrice: 1220,
  //     category: 'No category',
  //     brand: 'No brand',
  //     lastCheck: new Date('2023-12-10T12:35:00'),
  //     lastPriceChanged: new Date('2023-12-10T11:15:00'),
  //     name: 'Apple iPhone 14 Pro 128Gb Deep Purple (43554355) samsung galaxy 20333',
  //     numberOfGoods: 11,
  //     ranking: 2
  //   },
  //   {
  //     minPrice: 2120.50,
  //     maxPrice: 2570.95,
  //     clientPrice: 1220,
  //     category: 'No category',
  //     brand: 'No brand',
  //     lastCheck: new Date('2023-12-10T12:35:00'),
  //     lastPriceChanged: new Date('2023-12-10T11:15:00'),
  //     name: 'OlehPhone iPhone 14 Pro 128Gb Deep Purple (43554355) samsung galaxy 20333',
  //     numberOfGoods: 11,
  //     ranking: 2
  //   },
  //   {
  //     minPrice: 9120.50,
  //     maxPrice: 9570.95,
  //     clientPrice: 1220,
  //     category: 'No category',
  //     brand: 'No brand',
  //     lastCheck: new Date('2023-12-10T12:35:00'),
  //     lastPriceChanged: new Date('2023-12-10T11:15:00'),
  //     name: 'Apple With Golden Frame iPhone 14 Pro 128Gb Deep Purple (43554355) samsung galaxy 20333',
  //     numberOfGoods: 11,
  //     ranking: 2
  //   },
  //   {
  //     minPrice: 10120.50,
  //     maxPrice: 10570.95,
  //     clientPrice: 1220,
  //     category: 'No category',
  //     brand: 'No brand',
  //     lastCheck: new Date('2023-12-10T12:35:00'),
  //     lastPriceChanged: new Date('2023-12-10T11:15:00'),
  //     name: 'Max iPhone 140 Luxuary 128Gb Deep Purple (43554355) samsung galaxy 20333',
  //     numberOfGoods: 11,
  //     ranking: 2
  //   },
  //   {
  //     minPrice: 6120.50,
  //     maxPrice: 6570.95,
  //     clientPrice: 1220,
  //     category: 'No category',
  //     brand: 'No brand',
  //     lastCheck: new Date('2023-12-10T12:35:00'),
  //     lastPriceChanged: new Date('2023-12-10T11:15:00'),
  //     name: 'Apple from Odessa iPhone 14 Pro 128Gb Deep Purple (43554355) samsung galaxy 20333',
  //     numberOfGoods: 11,
  //     ranking: 2
  //   },
  //   {
  //     minPrice: 220.50,
  //     maxPrice: 470.95,
  //     clientPrice: 1220,
  //     category: 'No category',
  //     brand: 'No brand',
  //     lastCheck: new Date('2023-12-10T12:35:00'),
  //     lastPriceChanged: new Date('2023-12-10T11:15:00'),
  //     name: 'Jango iPhone 14 Pro 128Gb Deep Purple (43554355) samsung galaxy 20333',
  //     numberOfGoods: 11,
  //     ranking: 2
  //   },
  //   {
  //     minPrice: 1120.50,
  //     maxPrice: 1570.95,
  //     clientPrice: 1220,
  //     category: 'No category',
  //     brand: 'No brand',
  //     lastCheck: new Date('2023-12-10T12:35:00'),
  //     lastPriceChanged: new Date('2023-12-10T11:15:00'),
  //     name: 'HeyMaster iPhone 14 Pro 128Gb Deep Purple (43554355) samsung galaxy 20333',
  //     numberOfGoods: 11,
  //     ranking: 2
  //   },
  //   {
  //     minPrice: 1120.50,
  //     maxPrice: 1570.95,
  //     clientPrice: 1220,
  //     category: 'No category',
  //     brand: 'No brand',
  //     lastCheck: new Date('2023-12-10T12:35:00'),
  //     lastPriceChanged: new Date('2023-12-10T11:15:00'),
  //     name: 'We goona make it 14 Pro 128Gb Deep Purple (43554355) samsung galaxy 20333',
  //     numberOfGoods: 11,
  //     ranking: 2
  //   },
  // ];
}
