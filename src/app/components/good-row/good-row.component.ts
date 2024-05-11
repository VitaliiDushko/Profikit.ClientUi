import { Component, Input } from '@angular/core';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';
import { CommonModule } from '@angular/common';
import { Good } from '../../models/good.model';

@Component({
  selector: 'good-row',
  standalone: true,
  imports: [CommonModule, DateCustomFormatPipe],
  templateUrl: './good-row.component.html',
  styleUrl: './good-row.component.scss',
})
export class GoodRowComponent {
  @Input() selected: boolean = false;
  @Input() good: Good | undefined = undefined;
}
