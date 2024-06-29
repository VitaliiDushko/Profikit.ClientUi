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
  updateEntity,
} from '@ngrx/signals/entities';
import { inject } from '@angular/core';
import { CategoriesService } from '../services/categories.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import { Category } from '../models/category.model';

interface MetaDataCompProductsStore {
  isLoading: boolean;
  lastAddedId: string;
  categoryFilter: string;
}

const initialState: MetaDataCompProductsStore = {
  isLoading: false,
  categoryFilter: '',
  lastAddedId: '',
};

export const CategoryStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<Category>(),
  withMethods((store, categoriesService = inject(CategoriesService)) => ({
    load: rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() => patchState(store, { isLoading: true })),
        switchMap(() => {
          return categoriesService.getCategories().pipe(
            tapResponse({
              next: (items) => {
                patchState(store, setAllEntities(items));
                patchState(store, { isLoading: false });
              },
              error: (err) => {
                console.error(err);
                patchState(store, { isLoading: false });
              },
            })
          );
        })
      )
    ),
    emptyStore(): void {
      patchState(store, removeAllEntities());
      patchState(store, (state) => {
        return {
          isLoading: false,
          categoryFilter: '',
          lastAddedId: '',
        };
      });
    },
    addCategory: rxMethod<{
      name: string;
      color: string;
    }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((param) => {
          return categoriesService.addCategory(param.name, param.color).pipe(
            tapResponse({
              next: (res) => {
                patchState(store, addEntity(res));
                patchState(store, (state) => {
                  return {
                    ...state,
                    lastAddedId: res.id,
                    isLoading: false,
                  };
                });
              },
              error: (err) => {
                patchState(store, (state) => {
                  return {
                    ...state,
                    isLoading: false,
                  };
                });
                console.error(err);
              },
            })
          );
        })
      )
    ),
    updateCategory: rxMethod<{
      id: string;
      name: string;
      color: string;
    }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((param) => {
          return categoriesService
            .updateCategory(param.id, param.name, param.color)
            .pipe(
              tapResponse({
                next: (res) => {
                  patchState(
                    store,
                    updateEntity({
                      id: param.id,
                      changes: { name: param.name, color: param.color },
                    })
                  );
                  patchState(store, (state) => {
                    return {
                      ...state,
                      isLoading: false,
                    };
                  });
                },
                error: (err) => {
                  patchState(store, (state) => {
                    return {
                      ...state,
                      isLoading: false,
                    };
                  });
                  console.error(err);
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
          return categoriesService.removeCategory(id).pipe(
            tapResponse({
              next: (res) => {
                patchState(store, removeEntity(id));
                patchState(store, { isLoading: false });
              },
              error: (err) => {
                console.error(err);
                patchState(store, { isLoading: false });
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
