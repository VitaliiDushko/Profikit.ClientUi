import { Component } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { Languages } from '../../store/app-state.store';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  constructor(private translationService: TranslationService) {}

  switchToEnglish() {
    this.translationService.switchLanguage(Languages.EN);
  }

  switchToPolish() {
    this.translationService.switchLanguage(Languages.PL);
  }
}
