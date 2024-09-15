import {
  ChangeDetectionStrategy,
  Component,
  Input,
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
import { GoodsStore } from '../../store/goods.store';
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
  readonly store = inject(GoodsStore);
  goods = this.store.entities;
  good = computed(() => {
    const foundGood = this.goods().find((g) => g.id === this.goodId);
    if (foundGood) {
      return {
        ...foundGood,
        minPriceDev: Number(
          (
            ((foundGood.clientPrice - foundGood.minPrice) /
              foundGood.minPrice) *
            100
          ).toFixed(1)
        ),
        maxPriceDev: Number(
          (
            ((foundGood.clientPrice - foundGood.maxPrice) /
              foundGood.maxPrice) *
            100
          ).toFixed(1)
        ),
        averagePriceDev: Number(
          (
            ((foundGood.clientPrice - foundGood.averagePrice) /
              foundGood.averagePrice) *
            100
          ).toFixed(1)
        ),
      };
    }
    return undefined;
  });
}
