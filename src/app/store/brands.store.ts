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
  removeAllEntities,
  removeEntity,
  setAllEntities,
  updateEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { inject } from '@angular/core';
import { BrandsService } from '../services/brands.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import { Brand } from '../models/brand.model';

interface MetaDataCompProductsStore {
  isLoading: boolean;
  brandsFilter: string;
  lastAddedId: string;
}

const initialState: MetaDataCompProductsStore = {
  isLoading: false,
  brandsFilter: '',
  lastAddedId: '',
};

export const BrandsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<Brand>(),
  withMethods((store, brandsService = inject(BrandsService)) => ({
    load: rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() => patchState(store, { isLoading: true })),
        switchMap(() => {
          return brandsService.getBrands().pipe(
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
          brandsFilter: '',
          lastAddedId: '',
        };
      });
    },
    addBrand: rxMethod<{
      name: string;
      color: string;
    }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((param) => {
          return brandsService.addBrand(param.name, param.color).pipe(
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
              },
            })
          );
        })
      )
    ),
    updateBrand: rxMethod<{
      id: string;
      name: string;
      color: string;
    }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((param) => {
          return brandsService
            .updateBrand(param.id, param.name, param.color)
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
    removeBrand: rxMethod<string>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((id) => {
          return brandsService.removeBrand(id).pipe(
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
    updateBrandsFilter(filter: string): void {
      patchState(store, (state) => ({
        ...state,
        brandsFilter: filter,
      }));
    },
    removeAllEntities: () => {
      patchState(store, removeAllEntities());
    },
  }))
);
