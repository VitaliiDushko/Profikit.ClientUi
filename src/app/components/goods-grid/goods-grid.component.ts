import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoodCardComponent } from '../good-card/good-card.component';
import { Good } from '../../models/good.model';
import { ProductsService } from '../../services/products.service';
import { Router } from '@angular/router';
import { GoodsStore } from '../../store/goods.store';
import { GoodRowComponent } from '../good-row/good-row.component';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'goods-grid',
  standalone: true,
  imports: [CommonModule, GoodCardComponent, GoodRowComponent, FormsModule],
  templateUrl: './goods-grid.component.html',
  styleUrl: './goods-grid.component.scss',
  animations: [
    trigger('fadeInOut', [
      state('void', style({
        opacity: 0
      })),
      transition('void <=> *', animate(200)), // Adjust time as needed
    ])
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoodsGridComponent implements OnInit {

  private readonly store = inject(GoodsStore);
  private readonly router = inject(Router);
  private searchSig = signal<string>('');

  goods = this.store.entities;
  isCardsView = false;
  searchValue = '';

  ngOnInit(): void {
  }

  search(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchSig.set(value);
  }

  onCardClick(good: Good) {
    this.router.navigate(['/products/details', good.id]);
   // this.router.navigate(['/destination-page', { data: good }]);
  }

  switchViewToCards(cardViewRequested: boolean) {
    this.isCardsView = cardViewRequested;
  }
}
