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
  isMenuCollapsed: boolean;
  isProductList: boolean;
};

const initialState: AppState = {
  title: '',
  subtitle: '',
  currentPagePath: '',
  isMenuCollapsed: false,
  isProductList: false,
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
    updateMenuState(isCollapsed: boolean): void {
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
  })),
  withHooks({
    onInit: (store) => {
      try {
        const appStateStr = localStorage.getItem(ProfikitAppState);
        if (appStateStr) {
          const appState = JSON.parse(appStateStr);
          store.updateAppState(appState);
        }
      } catch (e) {}
    },
  })
);
