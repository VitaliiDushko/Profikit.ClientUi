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
import { Good } from '../models/good.model';
import { inject } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import { CompetitorsProduct } from '../models/competitors-product.model';

interface MetaDataCompProductsStore {
  isLoading: boolean;
  errorIsHappened: boolean;
}

const initialState: MetaDataCompProductsStore = {
  isLoading: false,
  errorIsHappened: false,
};

export const CompetitorsProductsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<CompetitorsProduct>(),
  withMethods((store, productService = inject(ProductsService)) => ({
    load: rxMethod<string>(
      pipe(
        debounceTime(300),
        tap(() =>
          patchState(store, { isLoading: true, errorIsHappened: false })
        ),
        switchMap((id) => {
          return productService.getCompetitorsProductsList(id).pipe(
            tapResponse({
              next: (products) => {
                patchState(store, setAllEntities(products));
                patchState(store, { isLoading: false });
              },
              error: (err) => {
                patchState(store, { errorIsHappened: true, isLoading: false });
              },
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
