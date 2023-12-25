import { Component, Input  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';
import { Good } from '../../models/good.model';

@Component({
  selector: 'good-card',
  standalone: true,
  imports: [CommonModule, DateCustomFormatPipe],
  templateUrl: './good-card.component.html',
  styleUrl: './good-card.component.scss'
})
export class GoodCardComponent {
  @Input() good: Good | undefined = undefined;
}
