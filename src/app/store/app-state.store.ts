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
  currentPagePath: string;
  isMenuCollapsed: boolean;
};

const initialState: AppState = {
  title: '',
  currentPagePath: '',
  isMenuCollapsed: false,
};

export const AppStateStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    updateCurrentPage(pageTitle: string, currentPagePath: string): void {
      patchState(store, (state) => ({
        ...state,
        title: pageTitle,
        currentPagePath: currentPagePath,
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
