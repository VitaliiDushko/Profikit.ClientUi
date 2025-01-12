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
  removeEntities,
  setAllEntities,
  updateEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { Good } from '../models/good.model';
import { inject } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import { AsyncOperationResult } from '../models/async-operation-result.model';
import { LinksService } from '../services/links.service';
import { OperationType } from '../models/operation-type';

interface MetaDateGoodsStore {
  isLoading: boolean;
  selectedGoods: { [id: string]: number | undefined };
  selectedCounter: number;
  asyncOperationResult: AsyncOperationResult;
  operationType: OperationType;
  textForSnackBar: string | undefined;
}

const initialState: MetaDateGoodsStore = {
  isLoading: false,
  selectedGoods: {},
  selectedCounter: 0,
  asyncOperationResult: AsyncOperationResult.None,
  operationType: OperationType.None,
  textForSnackBar: undefined,
};

export const GoodsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<Good>(),
  withMethods(
    (
      store,
      productService = inject(ProductsService),
      linksService = inject(LinksService)
    ) => ({
      load: rxMethod<void>(
        pipe(
          debounceTime(300),
          tap(() => {
            patchState(store, removeAllEntities());
            patchState(store, (state) => {
              return {
                isLoading: true,
                selectedGoods: {},
                selectedCounter: 0,
                asyncOperationResult: AsyncOperationResult.InProgress,
                operationType: OperationType.Load,
                textForSnackBar: undefined,
              };
            });
          }),
          switchMap(() => {
            return productService.getProducts().pipe(
              tapResponse({
                next: (goods) => {
                  patchState(store, setAllEntities(goods));
                  patchState(store, {
                    isLoading: false,
                    asyncOperationResult: AsyncOperationResult.Success,
                    textForSnackBar: 'PAGES.PRODUCTS.LOADED',
                  });
                },
                error: function (error: unknown): void {
                  console.error(error);
                  patchState(store, {
                    isLoading: false,
                    asyncOperationResult: AsyncOperationResult.Error,
                    textForSnackBar: 'PAGES.PRODUCTS.LOAD_ERROR',
                  });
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
            selectedGoods: {},
            selectedCounter: 0,
            asyncOperationResult: AsyncOperationResult.None,
            operationType: OperationType.None,
            textForSnackBar: undefined,
          };
        });
      },
      removeSelectedProducts: rxMethod<void>(
        pipe(
          tap(() =>
            patchState(store, {
              isLoading: true,
              asyncOperationResult: AsyncOperationResult.InProgress,
              operationType: OperationType.Remove,
              textForSnackBar: undefined,
            })
          ),
          switchMap(() => {
            const idsToRemove = Object.keys(store.selectedGoods());
            return productService.removeProducts(idsToRemove).pipe(
              tapResponse({
                next: (res) => {
                  patchState(store, removeEntities(idsToRemove));
                  patchState(store, (state) => {
                    return {
                      ...state,
                      selectedGoods: {},
                      selectedCounter: 0,
                      isLoading: false,
                      asyncOperationResult: AsyncOperationResult.Success,
                      textForSnackBar: 'PAGES.PRODUCTS.REMOVED',
                    };
                  });
                },
                error: function (error: unknown): void {
                  console.error(error);
                  patchState(store, (state) => {
                    return {
                      ...state,
                      selectedGoods: {},
                      selectedCounter: 0,
                      isLoading: false,
                      asyncOperationResult: AsyncOperationResult.Error,
                      textForSnackBar: 'PAGES.PRODUCTS.REMOVE_ERROR',
                    };
                  });
                },
              })
            );
          })
        )
      ),
      parseLinks: rxMethod<{
        profileId: string;
        manualLinks: string[];
        file?: File;
      }>(
        pipe(
          debounceTime(300),
          tap(() =>
            patchState(store, {
              isLoading: true,
              asyncOperationResult: AsyncOperationResult.InProgress,
              operationType: OperationType.Request,
              textForSnackBar: undefined,
            })
          ),
          switchMap((param) => {
            return linksService
              .addLinks({
                profileId: param.profileId,
                manualLinks: param.manualLinks,
                file: param.file,
              })
              .pipe(
                tapResponse({
                  next: (res) => {
                    patchState(store, {
                      isLoading: false,
                      asyncOperationResult: AsyncOperationResult.Success,
                      textForSnackBar:
                        'PAGES.PRODUCTS.COMPONENTS.MODAL_ADD_PRODUCT.LINKS_ADDED',
                    });
                  },
                  error: (err) => {
                    console.error(err);
                    patchState(store, {
                      isLoading: false,
                      asyncOperationResult: AsyncOperationResult.Error,
                      textForSnackBar:
                        'PAGES.PRODUCTS.COMPONENTS.MODAL_ADD_PRODUCT.LINKS_ADD_ERROR',
                    });
                  },
                })
              );
          })
        )
      ),
      scrapeAndParseLink: rxMethod<{
        profileId: string;
        url: string;
      }>(
        pipe(
          debounceTime(300),
          tap(() =>
            patchState(store, {
              isLoading: true,
              asyncOperationResult: AsyncOperationResult.InProgress,
              operationType: OperationType.Request,
              textForSnackBar: undefined,
            })
          ),
          switchMap((param) => {
            return linksService
              .scrapeAndParseLink({
                ProfileId: param.profileId,
                Url: param.url,
              })
              .pipe(
                tapResponse({
                  next: (res) => {
                    patchState(store, {
                      isLoading: false,
                      asyncOperationResult: AsyncOperationResult.Success,
                      textForSnackBar:
                        'PAGES.PRODUCTS.COMPONENTS.MODAL_ADD_PRODUCT.LINK_SCRAPED_AND_PARSED',
                    });
                  },
                  error: (err) => {
                    console.error(err);
                    patchState(store, {
                      isLoading: false,
                      asyncOperationResult: AsyncOperationResult.Error,
                      textForSnackBar:
                        'PAGES.PRODUCTS.COMPONENTS.MODAL_ADD_PRODUCT.LINK_SCRAPE_AND_PARSE_ERROR',
                    });
                  },
                })
              );
          })
        )
      ),
      selectProducts(idsToSelect: string[]) {
        patchState(store, (state) => {
          const selectedGoods: { [id: string]: number | undefined } =
            structuredClone(state.selectedGoods);
          const goods = store
            .entities()
            .filter((g) => idsToSelect.includes(g.id));
          let pageCounter = state.selectedCounter;
          for (const good of goods) {
            if (selectedGoods[good.id] !== undefined) {
              continue;
            }
            pageCounter++;
            selectedGoods[good.id] = pageCounter;
          }
          return {
            ...state,
            selectedGoods,
            selectedCounter: pageCounter,
          };
        });
      },
      selectAllProducts() {
        //not in use now
        patchState(store, (state) => {
          const selectedGoods: { [id: string]: number | undefined } = {};
          const goods = store.entities();
          let counter = 0;
          for (const good of goods) {
            counter++;
            selectedGoods[good.id] = counter;
          }
          return {
            ...state,
            selectedGoods,
            selectedCounter: counter,
          };
        });
      },
      unselectAllProducts() {
        patchState(store, (state) => {
          return {
            ...state,
            selectedGoods: {},
            selectedCounter: 0,
          };
        });
      },
      selectUnSelectProduct(id: string) {
        if (store.selectedGoods()[id]) {
          // patchState(store, updateEntity({ id, changes: { selected: false } }));
          patchState(store, (state) => {
            const selectedGoods = { ...state.selectedGoods };
            selectedGoods[id] = undefined;
            return {
              ...state,
              selectedGoods,
              selectedCounter: state.selectedCounter - 1,
            };
          });
          return;
        }
        // patchState(store, updateEntity({ id, changes: { selected: true } }));
        patchState(store, (state) => {
          const selectedGoods = { ...state.selectedGoods };
          selectedGoods[id] = state.selectedCounter + 1;
          return {
            ...state,
            selectedGoods,
            selectedCounter: state.selectedCounter + 1,
          };
        });
      },
    })
  )
);
