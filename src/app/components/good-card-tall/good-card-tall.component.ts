import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Good } from '../../models/good.model';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';

@Component({
  selector: 'good-card-tall',
  standalone: true,
  imports: [CommonModule, DateCustomFormatPipe],
  templateUrl: './good-card-tall.component.html',
  styleUrl: './good-card-tall.component.scss'
})
export class GoodCardTallComponent {
  @Input() good: Good | undefined = undefined;
}
