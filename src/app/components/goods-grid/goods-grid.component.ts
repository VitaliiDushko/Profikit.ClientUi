import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoodCardComponent } from '../good-card/good-card.component';
import { Good } from '../../models/good.model';
import { ProductsService } from '../../services/products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'goods-grid',
  standalone: true,
  imports: [CommonModule, GoodCardComponent],
  templateUrl: './goods-grid.component.html',
  styleUrl: './goods-grid.component.scss'
})
export class GoodsGridComponent implements OnInit {
  
  goods: Good[] = [];

  constructor(private productsService: ProductsService, private router: Router) {
  }

  ngOnInit(): void {
    this.productsService.getProducts().subscribe(goods => {
      
      this.goods = goods;
    })
  }

  onCardClick(good: Good) {
    
    this.router.navigate(['/products/details', good.id]);
   // this.router.navigate(['/destination-page', { data: good }]);
  }
}
