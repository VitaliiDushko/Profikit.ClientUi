import { Component, inject, computed } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { AppStateStore, Languages } from '../../store/app-state.store';
import { SimpleDropdownComponent } from '../common/simple-dropdown/simple-dropdown.component';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    SimpleDropdownComponent,
    TranslateModule,
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  private readonly appState = inject(AppStateStore);
  private languages = this.appState.languages;
  private selectedLanguage = this.appState.selectedLanguage;
  isLanguageDropdownOpen = false;
  languagesToSelect = computed(() => {
    return this.languages().map((language) => ({
      id: language,
      value: this.getLanguageFullName(language),
    }));
  });
  selectedLanguageObj = computed(() => {
    const selLanguage = this.selectedLanguage();
    if (!selLanguage) {
      return { id: '', value: '' };
    }
    return {
      id: selLanguage,
      value: this.getLanguageFullName(selLanguage),
    };
  });

  constructor() {}

  onLanguageSelected(languageSelected: { id: string; value: string }) {
    this.appState.updateSiteLanguage(languageSelected.id as Languages);
    setTimeout(() => {
      this.isLanguageDropdownOpen = false;
    }, 50);
  }

  private getLanguageFullName(lang: Languages) {
    switch (lang) {
      case Languages.EN:
        return 'English';
      case Languages.PL:
        return 'Polski';
      case Languages.BG:
        return 'Български';
      case Languages.UA:
        return 'Українська';
      case Languages.RU:
        return 'Русский';
      default:
        return '';
    }
  }
}
