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
  isProductsSelectMode: boolean;
  isMenuCollapsed: boolean;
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
  isProductsSelectMode: false,
  isMenuCollapsed: false,
  isProductList: false,
  isLoadingWithSpinner: false,
  selectedLanguage: Languages.EN,
  languages: Object.values(Languages) as Languages[],
};

export const AppStateStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    updateCurrentPage(pageTitle: string, currentPagePath: string): void {
      patchState(store, (state) => ({
        ...state,
        title: pageTitle,
        subtitle: '',
        currentPagePath: currentPagePath,
      }));
    },
    updateProductsFilter(filter: string): void {
      patchState(store, (state) => ({
        ...state,
        productsFilter: filter,
      }));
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
    updateMenuState(isCollapsed: boolean): void {
      console.log('updateMenuState:', isCollapsed);
      patchState(store, (state) => {
        const newState = {
          ...state,
          isMenuCollapsed: isCollapsed,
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
