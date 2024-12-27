import { Signal } from '@angular/core';
import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';

export const ProfikitAppState = 'ProfikitAppState';

export type AppState = {
  title: string;
  subtitle: string;
  currentPagePath: string;
  productsFilter: string;
  productsCurrentPage: number;
  productsTotalPages: number;
  productsItemsOnPage: number;
  catBrandsFilter: string;
  myStoresFilter: string;
  competitorsFilter: string;
  competitorsProductFilter: string;
  isProductsSelectMode: boolean;
  isMenuCollapsed: boolean;
  isMenuCollapsedProgrammatically: boolean;
  isProductList: boolean;
  isLoadingWithSpinner: boolean;
  selectedLanguage: Languages;
  languages: Languages[];
};

export enum Languages {
  EN = 'en',
  PL = 'pl',
  BG = 'bg',
  UA = 'ua',
  RU = 'ru',
}

const initialState: AppState = {
  title: '',
  subtitle: '',
  currentPagePath: '',
  productsFilter: '',
  productsCurrentPage: 1,
  productsTotalPages: 1,
  productsItemsOnPage: 0,
  catBrandsFilter: '',
  myStoresFilter: '',
  competitorsFilter: '',
  competitorsProductFilter: '',
  isProductsSelectMode: false,
  isMenuCollapsed: false,
  isMenuCollapsedProgrammatically: false,
  isProductList: false,
  isLoadingWithSpinner: false,
  selectedLanguage: Languages.EN,
  languages: Object.values(Languages) as Languages[],
};

export const AppStateStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    getFilterForCurrentPage(): string {
      const pageTitle = store.title();
      let filter = '';
      switch (pageTitle) {
        case 'PAGES.PRODUCTS.TITLE':
          filter = store.productsFilter();
          break;
        case 'PAGES.CATEGORIES_BRANDS.TITLE':
          filter = store.catBrandsFilter();
          break;
        case 'PAGES.MY_STORES.TITLE':
          filter = store.myStoresFilter();
          break;
        case 'PAGES.COMPETITORS.TITLE':
          filter = store.competitorsFilter();
          break;
        case 'PAGES.COMPETITORS_PRODUCTS.TITLE':
          filter = store.competitorsProductFilter();
          break;
        default:
          filter = '';
      }
      return filter;
    },
    updateCurrentPage(pageTitle: string, currentPagePath: string): void {
      patchState(store, (state) => ({
        ...state,
        title: pageTitle,
        subtitle: '',
        currentPagePath: currentPagePath,
      }));
    },
    updateFilter(filter: string): void {
      console.log('updateFilter:', filter);
      filter = filter.trim().toLowerCase();
      const pageTitle = store.title();
      switch (pageTitle) {
        case 'PAGES.PRODUCTS.TITLE':
          console.log('updateFilter FOR PRODUCTS:', filter);
          patchState(store, (state) => ({
            ...state,
            productsFilter: filter,
          }));
          break;
        case 'PAGES.CATEGORIES_BRANDS.TITLE':
          console.log('updateFilter FOR CATEGORIES_BRANDS:', filter);
          patchState(store, (state) => ({
            ...state,
            catBrandsFilter: filter,
          }));
          break;
        case 'PAGES.MY_STORES.TITLE':
          patchState(store, (state) => ({
            ...state,
            myStoresFilter: filter,
          }));
          break;
        case 'PAGES.COMPETITORS.TITLE':
          patchState(store, (state) => ({
            ...state,
            competitorsFilter: filter,
          }));
          break;
        case 'PAGES.COMPETITORS_PRODUCTS.TITLE':
          patchState(store, (state) => ({
            ...state,
            competitorsProductFilter: filter,
          }));
          break;
        default:
          patchState(store, (state) => ({ ...state }));
          break;
      }
    },
    updateProductsSelectMode(isSelectable: boolean): void {
      patchState(store, (state) => ({
        ...state,
        isProductsSelectMode: isSelectable,
      }));
    },
    updateSubtitle(subtitle: string): void {
      patchState(store, (state) => ({
        ...state,
        subtitle,
      }));
    },
    updateAppState(appState: AppState): void {
      patchState(store, (state) => {
        return {
          ...appState,
        };
      });
    },
    updateProductPageState(
      productsCurrentPage: number | undefined = undefined,
      productsTotalPages: number | undefined = undefined,
      productsItemsOnPage: number | undefined = undefined
    ): void {
      console.log(
        `updateProductPageState: productsCurrentPage = ${productsCurrentPage}; productsTotalPages = ${productsTotalPages}; productsItemsOnPage = ${productsItemsOnPage}`
      );
      patchState(store, (state) => {
        const pCp =
          productsCurrentPage === undefined
            ? state.productsCurrentPage
            : productsCurrentPage;
        const pTp =
          productsTotalPages === undefined
            ? state.productsTotalPages
            : productsTotalPages;
        const pIoP =
          productsItemsOnPage === undefined
            ? state.productsItemsOnPage
            : productsItemsOnPage;
        return {
          ...state,
          productsCurrentPage: pCp,
          productsTotalPages: pTp,
          productsItemsOnPage: pIoP,
        };
      });
    },
    updateMenuState(
      isCollapsed: boolean,
      isProgrammatically: boolean = false
    ): void {
      console.log('updateMenuState:', isCollapsed);
      patchState(store, (state) => {
        const newState = {
          ...state,
          isMenuCollapsed: isCollapsed,
          isMenuCollapsedProgrammatically:
            (isCollapsed && isProgrammatically) ||
            state.isMenuCollapsedProgrammatically,
        };
        localStorage.setItem(ProfikitAppState, JSON.stringify(newState));
        return newState;
      });
    },
    updateProductsView(isList: boolean): void {
      patchState(store, (state) => {
        const newState = {
          ...state,
          isProductList: isList,
        };
        localStorage.setItem(ProfikitAppState, JSON.stringify(newState));
        return newState;
      });
    },
    updateSiteLanguage(language: Languages): void {
      patchState(store, (state) => {
        const newState = {
          ...state,
          selectedLanguage: language,
        };
        localStorage.setItem(ProfikitAppState, JSON.stringify(newState));
        return newState;
      });
    },
    loadingWithSpinner(isLoading: boolean): void {
      patchState(store, (state) => {
        return {
          ...state,
          isLoadingWithSpinner: isLoading,
        };
      });
    },
  })),
  withHooks({
    onInit: (store) => {
      try {
        const appStateStr = localStorage.getItem(ProfikitAppState);
        if (appStateStr) {
          const appState = JSON.parse(appStateStr);
          store.updateMenuState(appState.isMenuCollapsed);
          store.updateProductsView(appState.isProductList);
          store.updateSiteLanguage(appState.selectedLanguage);
        }
      } catch (e) {}
    },
  })
);
