import { patchState, signalStore, withHooks, withMethods, withState } from "@ngrx/signals";
import { tapResponse } from '@ngrx/operators';
import { setAllEntities, withEntities } from '@ngrx/signals/entities'
import { Good } from "../models/good.model";
import { inject } from "@angular/core";
import { ProductsService } from "../services/products.service";
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from "rxjs";

interface MetaDateGoodsStore {
  isLoading: boolean;
}

const initialState: MetaDateGoodsStore = {
  isLoading: false
}

export const GoodsStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withEntities<Good>(),
    withMethods((store, productService = inject(ProductsService)) => ({
        load: rxMethod<void>(pipe(
          debounceTime(300),
          distinctUntilChanged(),
          tap(() => patchState(store, { isLoading: true })),
          switchMap(() => {
            return productService.getProducts().pipe(
              tapResponse({
                next: (goods) => patchState(store, setAllEntities(goods)),
                error: console.error,
                finalize: () => patchState(store, { isLoading: false }),
              })
            );
          })
        ))
    })),
    withHooks({ onInit: (store) => store.load() })
  );