import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoodCardComponent } from '../good-card/good-card.component';
import { Good } from '../../models/good.model';
import { ProductsService } from '../../services/products.service';
import { Router } from '@angular/router';
import { GoodsStore } from '../../store/goods.store';

@Component({
  selector: 'goods-grid',
  standalone: true,
  imports: [CommonModule, GoodCardComponent],
  templateUrl: './goods-grid.component.html',
  styleUrl: './goods-grid.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoodsGridComponent implements OnInit {
  
  private readonly store = inject(GoodsStore);
  private readonly router = inject(Router);
  goods = this.store.entities;

  ngOnInit(): void {
  }

  onCardClick(good: Good) {
    this.router.navigate(['/products/details', good.id]);
   // this.router.navigate(['/destination-page', { data: good }]);
  }
}
