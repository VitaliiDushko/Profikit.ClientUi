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

interface MetaDateGoodsStore {
  isLoading: boolean;
  selectedGoods: { [id: string]: number | undefined };
  selectedCounter: number;
}

const initialState: MetaDateGoodsStore = {
  isLoading: false,
  selectedGoods: {},
  selectedCounter: 0,
};

export const GoodsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<Good>(),
  withMethods((store, productService = inject(ProductsService)) => ({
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
            };
          });
        }),
        switchMap(() => {
          return productService.getProducts().pipe(
            tapResponse({
              next: (goods) => {
                patchState(store, setAllEntities(goods));
                patchState(store, { isLoading: false });
              },
              error: function (error: unknown): void {
                console.error(error);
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
          selectedGoods: {},
          selectedCounter: 0,
        };
      });
    },
    removeSelectedProducts: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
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
                  };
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
  }))
);
