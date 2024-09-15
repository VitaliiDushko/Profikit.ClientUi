import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';
import { Good } from '../../models/good.model';
import { AppStateStore } from '../../store/app-state.store';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'good-card',
  standalone: true,
  imports: [CommonModule, DateCustomFormatPipe, TranslateModule],
  templateUrl: './good-card.component.html',
  styleUrl: './good-card.component.scss',
})
export class GoodCardComponent {
  @Input() selected: boolean = false;
  @Input() good: Good | undefined = undefined;
  private readonly appStateStore = inject(AppStateStore);
  isMenuCollapsed = this.appStateStore.isMenuCollapsed;

  getImageLink(): string {
    return this.good?.linkToImage ?? 'assets/icons/no-image.svg';
  }
}
