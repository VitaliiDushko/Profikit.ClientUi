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
}

const initialState: MetaDataCompProductsStore = {
  isLoading: false,
  brandsFilter: '',
};

export const BrandsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<Brand>(),
  withMethods((store, brandsService = inject(BrandsService)) => ({
    load: rxMethod<string>(
      pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => patchState(store, { isLoading: true })),
        switchMap((profileId) => {
          return brandsService.getBrands(profileId).pipe(
            tapResponse({
              next: (items) => patchState(store, setAllEntities(items)),
              error: console.error,
              finalize: () => patchState(store, { isLoading: false }),
            })
          );
        })
      )
    ),
    addBrand: rxMethod<{
      name: string;
      profileId: string;
      color: string;
    }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((param) => {
          return brandsService
            .addBrand(param.profileId, param.name, param.color)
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
    removeBrand: rxMethod<string>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((id) => {
          return brandsService.removeBrand(id).pipe(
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
