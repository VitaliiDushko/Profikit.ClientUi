import { Languages } from '../store/app-state.store';

// Map language to the corresponding currency
export function getCurrencyByLanguage(language: string): string {
  switch (language) {
    case Languages.RU:
      return 'RUB'; // Russian Ruble
    case Languages.BG:
      return 'BGN'; // Bulgarian Lev
    case Languages.UA:
      return 'UAH'; // Ukrainian Hryvnia
    case Languages.PL:
      return 'PLN'; // Polish Zloty
    case Languages.EN:
    default:
      return 'USD'; // US Dollar
  }
}

// Map language to the corresponding locale
export function getLocaleByLanguage(language: string): string {
  switch (language) {
    case Languages.RU:
      return 'ru-RU'; // Russian locale
    case Languages.BG:
      return 'bg-BG'; // Bulgarian locale
    case Languages.UA:
      return 'uk-UA'; // Ukrainian locale
    case Languages.PL:
      return 'pl-PL'; // Polish locale
    case Languages.EN:
    default:
      return 'en-US'; // US locale
  }
}
