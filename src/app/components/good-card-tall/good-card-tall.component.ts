import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Good } from '../../models/good.model';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { CompetitorsProductsStore } from '../../store/competitors-products.store';
import { GoodCardTall } from './good-card-tall.model';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'good-card-tall',
  standalone: true,
  imports: [CommonModule, DateCustomFormatPipe, TranslateModule],
  templateUrl: './good-card-tall.component.html',
  styleUrl: './good-card-tall.component.scss',
  animations: [
    trigger('fadeInOut', [
      state(
        'void',
        style({
          opacity: 0,
        })
      ),
      transition('void <=> *', animate(0)), // Adjust time as needed
    ]),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoodCardTallComponent {
  @Input() goodId: string | null = null;
  @Input() isMobile: boolean = false;
  readonly store = inject(CompetitorsProductsStore);
  ownProduct = this.store.ownProduct;
  @Output() openMenuForId = new EventEmitter<{
    event: any;
  }>();
  good = computed(() => {
    const ownProduct = this.ownProduct();
    if (ownProduct) {
      return {
        ...ownProduct,
        minPriceDev: Number(
          (
            ((ownProduct.clientPrice - ownProduct.minPrice) /
              ownProduct.minPrice) *
            100
          ).toFixed(1)
        ),
        maxPriceDev: Number(
          (
            ((ownProduct.clientPrice - ownProduct.maxPrice) /
              ownProduct.maxPrice) *
            100
          ).toFixed(1)
        ),
        averagePriceDev: Number(
          (
            ((ownProduct.clientPrice - ownProduct.averagePrice) /
              ownProduct.averagePrice) *
            100
          ).toFixed(1)
        ),
      };
    }
    return undefined;
  });

  openMenu($event: any) {
    this.openMenuForId.emit({
      event: $event,
    });
  }
}
