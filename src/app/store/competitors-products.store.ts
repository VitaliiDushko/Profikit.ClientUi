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
  of,
  pipe,
  switchMap,
  tap,
} from 'rxjs';
import { CompetitorsProduct } from '../models/competitors-product.model';

interface MetaDataCompProductsStore {
  ownProduct: Good | undefined;
  isLoading: boolean;
  errorIsHappened: boolean;
  noProduct: boolean;
}

const initialState: MetaDataCompProductsStore = {
  isLoading: false,
  errorIsHappened: false,
  noProduct: false,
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
              return product?.id;
            }),
            catchError((error) => {
              patchState(store, { errorIsHappened: true, isLoading: false });
              return of(undefined);
            })
          );
        }),
        switchMap((id) => {
          const request = id
            ? productService.getCompetitorsProductsList(id)
            : of();
          if (!id) {
            patchState(store, { noProduct: true });
          }
          return request.pipe(
            tapResponse({
              next: (products) => {
                if (products) {
                  patchState(store, setAllEntities(products));
                  patchState(store, { isLoading: false });
                } else {
                  patchState(store, {
                    errorIsHappened: true,
                    isLoading: false,
                  });
                }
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
                patchState(store, { ownProduct: undefined, noProduct: true });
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
            switchMap((res) => {
              return productService
                .getProductById(store.ownProduct()?.id!)
                .pipe(
                  map((product) => {
                    patchState(store, { ownProduct: product });
                    return product?.id;
                  }),
                  catchError((error) => {
                    patchState(store, {
                      errorIsHappened: true,
                      isLoading: false,
                    });
                    return of(undefined);
                  })
                );
            }),
            switchMap((res) => {
              if (res) {
                return productService.getCompetitorsProductsList(
                  store.ownProduct()?.id!
                );
              } else {
                return of(undefined);
              }
            }),
            tapResponse({
              next: (products) => {
                if (products) {
                  patchState(store, setAllEntities(products));
                  patchState(store, { isLoading: false });
                } else {
                  patchState(store, {
                    errorIsHappened: true,
                    isLoading: false,
                  });
                }
              },
              error: (err) => {
                patchState(store, { errorIsHappened: true, isLoading: false });
              },
            })
          );
        })
      )
    ),
    cleanupStore: () => {
      patchState(store, removeAllEntities());
      patchState(store, initialState);
    },
  }))
);
