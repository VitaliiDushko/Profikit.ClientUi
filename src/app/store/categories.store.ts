import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { tapResponse } from '@ngrx/operators';
import {
  addEntity,
  removeEntity,
  removeAllEntities,
  setAllEntities,
  withEntities,
} from '@ngrx/signals/entities';
import { inject } from '@angular/core';
import { CategoriesService } from '../services/categories.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import { Category } from '../models/category.model';

interface MetaDataCompProductsStore {
  isLoading: boolean;
  categoryFilter: string;
}

const initialState: MetaDataCompProductsStore = {
  isLoading: false,
  categoryFilter: '',
};

export const CategoryStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<Category>(),
  withMethods((store, categoriesService = inject(CategoriesService)) => ({
    load: rxMethod<string>(
      pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => patchState(store, { isLoading: true })),
        switchMap((profileId) => {
          return categoriesService.getCategories(profileId).pipe(
            tapResponse({
              next: (items) => patchState(store, setAllEntities(items)),
              error: console.error,
              finalize: () => patchState(store, { isLoading: false }),
            })
          );
        })
      )
    ),
    addCategory: rxMethod<{
      name: string;
      profileId: string;
      color: string;
    }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((param) => {
          return categoriesService
            .addCategory(param.profileId, param.name, param.color)
            .pipe(
              tapResponse({
                next: (res) => patchState(store, addEntity(res)),
                error: console.error,
                finalize: () => {
                  patchState(store, (state) => {
                    return {
                      ...state,
                      isLoading: false,
                    };
                  });
                },
              })
            );
        })
      )
    ),
    removeCategory: rxMethod<string>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((id) => {
          debugger;
          return categoriesService.removeCategory(id).pipe(
            tapResponse({
              next: (res) => patchState(store, removeEntity(id)),
              error: console.error,
              finalize: () => {
                patchState(store, (state) => {
                  return {
                    ...state,
                    isLoading: false,
                  };
                });
              },
            })
          );
        })
      )
    ),
    updateCategoryFilter(filter: string): void {
      patchState(store, (state) => ({
        ...state,
        categoryFilter: filter,
      }));
    },
    removeAllEntities: () => {
      patchState(store, removeAllEntities());
    },
  }))
);
