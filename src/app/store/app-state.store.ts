import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';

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
    updateMenuState(isCollapsed: boolean): void {
      patchState(store, (state) => ({
        ...state,
        isMenuCollapsed: isCollapsed,
      }));
    },
  }))
);
