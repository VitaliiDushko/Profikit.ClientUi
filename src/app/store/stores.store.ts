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
import { StoresService } from '../services/stores.service';
import { ProfikitStore } from '../models/store.model';
import { AsyncOperationResult } from '../models/async-operation-result.model';

interface MetadataStoresStore {
  isLoading: boolean;
  asyncOperationResult: AsyncOperationResult;
  storesFilter: string;
}

const initialState: MetadataStoresStore = {
  isLoading: false,
  storesFilter: '',
  asyncOperationResult: AsyncOperationResult.None,
};

export const StoresStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<ProfikitStore>(),
  withMethods((store, storesService = inject(StoresService)) => ({
    load: rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() =>
          patchState(store, {
            isLoading: true,
            asyncOperationResult: AsyncOperationResult.InProgress,
          })
        ),
        switchMap(() => {
          return storesService.getStores().pipe(
            tapResponse({
              next: (items) => {
                patchState(store, setAllEntities(items));
                patchState(store, {
                  isLoading: false,
                  asyncOperationResult: AsyncOperationResult.Success,
                });
              },
              error: (err) => {
                console.error(err);
                patchState(store, {
                  isLoading: false,
                  asyncOperationResult: AsyncOperationResult.Error,
                });
              },
            })
          );
        })
      )
    ),
    removeStore: rxMethod<string>(
      pipe(
        tap(() =>
          patchState(store, {
            isLoading: true,
            asyncOperationResult: AsyncOperationResult.InProgress,
          })
        ),
        switchMap((id) => {
          debugger;
          return storesService.removeStore(id).pipe(
            tapResponse({
              next: (res) => {
                debugger;
                patchState(store, removeEntity(id));
                patchState(store, {
                  isLoading: false,
                  asyncOperationResult: AsyncOperationResult.Success,
                });
              },
              error: (err) => {
                debugger;
                console.error(err);
                patchState(store, {
                  isLoading: false,
                  asyncOperationResult: AsyncOperationResult.Error,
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
          storesFilter: '',
        };
      });
    },
    updateStoresFilter(filter: string): void {
      patchState(store, (state) => ({
        ...state,
        storesFilter: filter,
      }));
    },
    removeAllEntities: () => {
      patchState(store, removeAllEntities());
    },
  }))
);
