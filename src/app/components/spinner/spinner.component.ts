import { CommonModule } from '@angular/common';
import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  Renderer2,
  inject,
} from '@angular/core';

@Component({
  selector: 'spinner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './spinner.component.html',
  styleUrl: './spinner.component.scss',
})
export class SpinnerComponent implements OnInit, OnDestroy {
  @Input() StylesForOverlay = '';

  dots = new Array(12); // Array to create 12 dots
  renderer = inject(Renderer2);

  ngOnInit() {
    this.renderer.addClass(document.body, 'no-scroll');
  }

  ngOnDestroy() {
    this.renderer.removeClass(document.body, 'no-scroll');
  }

  getDotStyle(index: number) {
    const angle = (index / 12) * 2 * Math.PI;
    const radius = 40; // Radius of the circle
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    const delay = ((12 - index) / 12) * -1.6 + 's'; // Adjusted for new duration

    return {
      top: `${50 + y}%`,
      left: `${50 + x}%`,
      animationDelay: delay,
    };
  }
}
