import { effect, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AppStateStore, Languages } from '../store/app-state.store';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private readonly appStateStore = inject(AppStateStore);
  private readonly siteLanguage = this.appStateStore.selectedLanguage;
  constructor(private translate: TranslateService) {
    this.translate.addLangs([Languages.EN, Languages.PL, Languages.BG]);
    this.translate.setDefaultLang(Languages.EN);
    effect(() => {
      this.translate.use(this.siteLanguage());
    });
  }
}
