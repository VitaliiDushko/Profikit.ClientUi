import { effect, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AppStateStore, Languages } from '../store/app-state.store';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private readonly appStateStore = inject(AppStateStore);
  private readonly siteLanguage = this.appStateStore.language;
  constructor(private translate: TranslateService) {
    this.translate.addLangs([Languages.EN, Languages.PL]);
    this.translate.setDefaultLang(Languages.EN);
    effect(() => {
      this.translate.use(this.siteLanguage());
    });
  }

  switchLanguage(language: Languages) {
    this.appStateStore.updateSiteLanguage(language);
    this.translate.use(language);
  }
}
