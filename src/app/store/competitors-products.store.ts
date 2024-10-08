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
  removeEntity,
  setAllEntities,
  withEntities,
} from '@ngrx/signals/entities';
import { Good } from '../models/good.model';
import { inject } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  EMPTY,
  map,
  pipe,
  switchMap,
  tap,
} from 'rxjs';
import { CompetitorsProduct } from '../models/competitors-product.model';

interface MetaDataCompProductsStore {
  ownProduct: Good | undefined;
  isLoading: boolean;
  errorIsHappened: boolean;
}

const initialState: MetaDataCompProductsStore = {
  isLoading: false,
  errorIsHappened: false,
  ownProduct: undefined,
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
          return productService.getProductById(id).pipe(
            map((product) => {
              patchState(store, { ownProduct: product });
              return product.id;
            }),
            catchError((error) => {
              patchState(store, { errorIsHappened: true, isLoading: false });
              // Throw error to stop further execution
              return EMPTY;
            })
          );
        }),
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
    removeOwnProduct: rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() =>
          patchState(store, { isLoading: true, errorIsHappened: false })
        ),
        switchMap(() => {
          const ownProduct = store.ownProduct();
          if (!ownProduct) {
            patchState(store, { errorIsHappened: true, isLoading: false });
            return EMPTY;
          }
          return productService.removeProduct(ownProduct.id).pipe(
            tapResponse({
              next: (res) => {
                patchState(store, { ownProduct: undefined });
                patchState(store, removeAllEntities());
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
    removeProductLink: rxMethod<string>(
      pipe(
        debounceTime(300),
        tap(() =>
          patchState(store, { isLoading: true, errorIsHappened: false })
        ),
        switchMap((id) => {
          return productService.removeProductLink(id).pipe(
            tapResponse({
              next: (res) => {
                patchState(store, removeEntity(id));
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
