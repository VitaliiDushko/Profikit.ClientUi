import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { tapResponse } from '@ngrx/operators';
import {
  removeAllEntities,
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
}

const initialState: MetaDataCompProductsStore = {
  isLoading: false,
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
    removeAllEntities: () => {
      patchState(store, removeAllEntities());
    },
  }))
);
