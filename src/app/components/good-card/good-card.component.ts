import { Component, Input  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Good } from './good-card.model';

@Component({
  selector: 'good-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './good-card.component.html',
  styleUrl: './good-card.component.scss'
})
export class GoodCardComponent {
  @Input() good: Good | undefined = undefined;
}
