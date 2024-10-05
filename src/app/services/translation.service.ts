import { effect, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AppStateStore, Languages } from '../store/app-state.store';
import { registerLocaleData } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private readonly appStateStore = inject(AppStateStore);
  private readonly siteLanguage = this.appStateStore.selectedLanguage;

  constructor(private translate: TranslateService) {
    this.translate.addLangs([
      Languages.EN,
      Languages.PL,
      Languages.BG,
      Languages.UA,
      Languages.RU,
    ]);
    this.translate.setDefaultLang(Languages.EN);
    effect(() => {
      this.loadLocaleData(this.siteLanguage());
      this.translate.use(this.siteLanguage());
    });
  }

  private loadLocaleData(locale: string): void {
    switch (locale) {
      case Languages.RU:
        import('@angular/common/locales/ru').then((module) =>
          registerLocaleData(module.default, 'ru-RU')
        );
        break;
      case Languages.BG:
        import('@angular/common/locales/bg').then((module) =>
          registerLocaleData(module.default, 'bg-BG')
        );
        break;
      case Languages.UA:
        import('@angular/common/locales/uk').then((module) =>
          registerLocaleData(module.default, 'uk-UA')
        );
        break;
      case Languages.PL:
        import('@angular/common/locales/pl').then((module) =>
          registerLocaleData(module.default, 'pl-PL')
        );
        break;
      case Languages.EN:
      default:
        import('@angular/common/locales/en').then((module) =>
          registerLocaleData(module.default, 'en-US')
        );
        break;
    }
  }
}
