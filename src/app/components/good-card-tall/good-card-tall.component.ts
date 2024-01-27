import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Good } from '../../models/good.model';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';
import { animate, state, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'good-card-tall',
  standalone: true,
  imports: [CommonModule, DateCustomFormatPipe],
  templateUrl: './good-card-tall.component.html',
  styleUrl: './good-card-tall.component.scss',
  animations: [
    trigger('fadeInOut', [
      state('void', style({
        opacity: 0
      })),
      transition('void <=> *', animate(300)), // Adjust time as needed
    ])
  ]
})
export class GoodCardTallComponent {
  @Input() good: Good | undefined = undefined;
}
